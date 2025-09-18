// server.js
// Main server file for the Student Result Prediction System API (Revised Schema)

// ----------------------------------------
// IMPORTS
// ----------------------------------------
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const xlsx = require('xlsx');
const cors = require('cors');
const cookieParser = require('cookie-parser'); // Added for cookie handling

// ----------------------------------------
// INITIALIZATION
// ----------------------------------------
const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key-for-jwt';

// ----------------------------------------
// MIDDLEWARE SETUP
// ----------------------------------------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // Use cookie-parser middleware

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// ----------------------------------------
// DATABASE (MONGODB) CONNECTION
// ----------------------------------------
const MONGO_URI = 'mongodb://localhost:27017/studentPredictionDB_v2';

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log('Successfully connected to MongoDB.'))
  .catch(err => console.error('Connection error', err));


// ----------------------------------------
// REVISED DATABASE SCHEMAS & MODELS
// ----------------------------------------

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    role: { type: String, enum: ['teacher', 'student', 'parent'], required: true },
    linked_student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' }, // For parents
    classrooms: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' }] // For teachers/students
});
const User = mongoose.model('User', userSchema);

const classroomSchema = new mongoose.Schema({
    class_number: { type: Number, required: true },
    section: { type: String, required: true },
    subject: { type: String, required: true },
    teacher_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
    created_at: { type: Date, default: Date.now }
});
const Classroom = mongoose.model('Classroom', classroomSchema);

const studentSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    roll_no: { type: Number },
    classrooms: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' }],
    parent_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    attendance: [{
        classroom_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' },
        month: String,
        attendance_pct: Number
    }]
});
const Student = mongoose.model('Student', studentSchema);

const examSchema = new mongoose.Schema({
    student_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    classroom_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom', required: true },
    max_marks: { type: Number, required: true },
    type: { type: String, enum: ['PAT', 'SAT'], required: true },
    exam_no: { type: Number, required: true },
    scores: { type: mongoose.Schema.Types.Mixed, required: true }, // For flexible scores like { Q1: 15, Total: 60 }
    percentage: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});
const Exam = mongoose.model('Exam', examSchema);

const predictionSchema = new mongoose.Schema({
    student_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    classroom_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom', required: true },
    features: {
        PAT_total_pct: Number,
        SAT_total_pct: Number,
        attendance_pct: Number,
        delta_PAT: Number,
        delta_SAT: Number,
        num_absences: Number
    },
    ml_output: {
        risk_score: Number,
        risk_category: String
    },
    llm_output: {
        explanation: String,
        recommendations: [String]
    },
    generated_at: { type: Date, default: Date.now }
});
const Prediction = mongoose.model('Prediction', predictionSchema);


// ----------------------------------------
// AUTHENTICATION & ROLE MIDDLEWARE
// ----------------------------------------
const authMiddleware = (req, res, next) => {
    const token = req.cookies.accessToken; // Read token from cookies

    if (!token) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid or expired token.' });
    }
};

const teacherOnly = (req, res, next) => {
    if (req.user && req.user.role === 'teacher') {
        next();
    } else {
        res.status(403).json({ message: 'Access denied. Teacher role required.' });
    }
};

// ----------------------------------------
// API ROUTES
// ----------------------------------------

// --- Authentication Routes ---
app.post('/api/auth/signup', async (req, res) => {
    try {
        const { name, email, password, role, phone } = req.body;
        if (!['teacher', 'student', 'parent'].includes(role)) {
            return res.status(400).json({ message: 'Invalid role specified.' });
        }

        if (await User.findOne({ email })) {
            return res.status(400).json({ message: 'User with this email already exists.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashedPassword, role, phone });
        await user.save();

        // If the new user is a student, create a corresponding student profile
        if (role === 'student') {
            const studentProfile = new Student({ user_id: user._id });
            await studentProfile.save();
        }

        res.status(201).json({ message: 'User created successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Server error during signup.', error: error.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ message: 'Invalid credentials.' });
        }

        const payload = { userId: user._id, role: user.role, name: user.name };
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });

        // Set token in an HTTP-only cookie
        res.cookie('accessToken', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // set to true in production
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000 // 24 hours
        }).json({ user: payload });

    } catch (error) {
        res.status(500).json({ message: 'Server error during login.', error: error.message });
    }
});

// Logout Route
app.post('/api/auth/logout', (req, res) => {
    res.clearCookie('accessToken').json({ message: 'Logged out successfully.' });
});

// Bulk User Registration (Teacher Only)
app.post('/api/auth/register/bulk', authMiddleware, teacherOnly, async (req, res) => {
    const usersToRegister = req.body;

    if (!Array.isArray(usersToRegister) || usersToRegister.length === 0) {
        return res.status(400).json({ message: 'Request body must be a non-empty array of users.' });
    }

    const results = { success: [], failed: [] };

    for (const userData of usersToRegister) {
        const { name, email, password, role, phone } = userData;

        if (!name || !email || !password || !role) {
            results.failed.push({ email: email || 'N/A', reason: 'Missing required fields (name, email, password, role).' });
            continue;
        }
        if (!['teacher', 'student', 'parent'].includes(role)) {
            results.failed.push({ email, reason: `Invalid role specified: ${role}.` });
            continue;
        }

        try {
            if (await User.findOne({ email })) {
                results.failed.push({ email, reason: 'User with this email already exists.' });
                continue;
            }

            const hashedPassword = await bcrypt.hash(password, 10);
            const user = new User({ name, email, password: hashedPassword, role, phone });
            await user.save();

            if (role === 'student') {
                const studentProfile = new Student({ user_id: user._id });
                await studentProfile.save();
            }
            results.success.push({ email, name, role });

        } catch (error) {
            results.failed.push({ email, reason: error.message || 'An unknown server error occurred.' });
        }
    }

    res.status(201).json({
        message: `Bulk registration complete. ${results.success.length} users created, ${results.failed.length} failed.`,
        results
    });
});


// --- Classroom & Student Enrollment (Teacher Only) ---
app.post('/api/classrooms', authMiddleware, teacherOnly, async (req, res) => {
    try {
        const { class_number, section, subject } = req.body;
        const classroom = new Classroom({
            class_number,
            section,
            subject,
            teacher_id: req.user.userId
        });
        await classroom.save();
        res.status(201).json(classroom);
    } catch (error) {
        res.status(500).json({ message: 'Failed to create classroom.', error: error.message });
    }
});

// GET all classrooms for the logged-in teacher
app.get('/api/classrooms', authMiddleware, teacherOnly, async (req, res) => {
    try {
        const classrooms = await Classroom.find({ teacher_id: req.user.userId })
            .populate('teacher_id', 'name');

        const classroomsWithStudentCount = classrooms.map(c => ({
            _id: c._id,
            class_number: c.class_number,
            section: c.section,
            subject: c.subject,
            teacher: c.teacher_id.name,
            student_count: c.students.length // Get the count of students
        }));

        res.status(200).json(classroomsWithStudentCount);
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve classrooms.', error: error.message });
    }
});

// GET a single classroom by ID
app.get('/api/classrooms/:classroomId', authMiddleware, teacherOnly, async (req, res) => {
    try {
        const { classroomId } = req.params;

        const classroom = await Classroom.findById(classroomId)
            .populate('teacher_id', 'name email') // Populate teacher's details
            .populate({
                path: 'students',
                populate: {
                    path: 'user_id',
                    select: 'name email' // Populate student's user details
                }
            });

        if (!classroom) {
            return res.status(404).json({ message: 'Classroom not found.' });
        }

        // Security check: Ensure the requesting teacher is assigned to this classroom
        if (classroom.teacher_id._id.toString() !== req.user.userId) {
            return res.status(403).json({ message: 'Access denied. You are not the teacher for this classroom.' });
        }

        res.status(200).json(classroom);

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ message: 'Invalid classroom ID format.' });
        }
        res.status(500).json({ message: 'Failed to retrieve classroom data.', error: error.message });
    }
});

// Enroll a single, existing student into a classroom
app.post('/api/classrooms/:classroomId/enroll', authMiddleware, teacherOnly, async (req, res) => {
    try {
        const { classroomId } = req.params;
        const { studentEmail } = req.body;

        const studentUser = await User.findOne({ email: studentEmail, role: 'student' });
        if (!studentUser) {
            return res.status(404).json({ message: 'Student user not found.' });
        }

        const studentProfile = await Student.findOne({ user_id: studentUser._id });
        if (!studentProfile) {
            return res.status(404).json({ message: 'Student profile not found.' });
        }

        // Add student to classroom and classroom to student using $addToSet to avoid duplicates
        await Classroom.findByIdAndUpdate(classroomId, { $addToSet: { students: studentProfile._id } });
        await Student.findByIdAndUpdate(studentProfile._id, { $addToSet: { classrooms: classroomId } });
        await User.findByIdAndUpdate(studentUser._id, { $addToSet: { classrooms: classroomId } });

        res.status(200).json({ message: 'Student successfully enrolled.' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to enroll student.', error: error.message });
    }
});

// Bulk enroll existing students from an Excel/CSV file
app.post('/api/classrooms/:classroomId/students/upload', authMiddleware, teacherOnly, upload.single('studentFile'), async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });
    
    const { classroomId } = req.params;
    if (!await Classroom.findById(classroomId)) {
        return res.status(404).json({ message: 'Classroom not found.' });
    }

    try {
        const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
        const data = xlsx.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);

        const results = { success: [], failed: [] };

        for (const row of data) {
            const studentEmail = row.email;
            if (!studentEmail) {
                results.failed.push({ email: 'N/A', reason: 'Missing email in file row.' });
                continue;
            }

            const studentUser = await User.findOne({ email: studentEmail, role: 'student' });
            if (!studentUser) {
                results.failed.push({ email: studentEmail, reason: 'Student not found.' });
                continue;
            }
            
            const studentProfile = await Student.findOne({ user_id: studentUser._id });

            await Classroom.findByIdAndUpdate(classroomId, { $addToSet: { students: studentProfile._id } });
            await Student.findByIdAndUpdate(studentProfile._id, { $addToSet: { classrooms: classroomId } });
            await User.findByIdAndUpdate(studentUser._id, { $addToSet: { classrooms: classroomId } });

            results.success.push({ email: studentEmail });
        }

        res.status(201).json({
            message: `Bulk enrollment complete. ${results.success.length} enrolled, ${results.failed.length} failed.`,
            results
        });

    } catch (error) {
        res.status(500).json({ message: 'Failed to process student file.', error: error.message });
    }
});

// --- Exam & Prediction Data Management (Teacher Only) ---
app.post('/api/exams/upload', authMiddleware, teacherOnly, upload.single('examFile'), async (req, res) => {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded.' });

    try {
        const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
        const data = xlsx.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);

        const examRecords = data.map(row => ({
            student_id: row.student_id, // This should now be the Student's _id, not User's _id
            classroom_id: row.classroom_id,
            max_marks: row.max_marks,
            type: row.type, // 'PAT' or 'SAT'
            exam_no: row.exam_no,
            scores: { Total: row.total_score /* Add other score fields as needed */ },
            percentage: (row.total_score / row.max_marks) * 100
        }));

        await Exam.insertMany(examRecords);
        res.status(201).json({ message: `${examRecords.length} exam records uploaded successfully.` });
    } catch (error) {
        res.status(500).json({ message: 'Failed to upload exam data.', error: error.message });
    }
});


// --- Dashboard Data Flow ---
app.get('/api/dashboard', authMiddleware, teacherOnly, async (req, res) => {
    try {
        // Find classrooms taught by the logged-in teacher
        const classrooms = await Classroom.find({ teacher_id: req.user.userId })
            .populate({
                path: 'students',
                populate: {
                    path: 'user_id',
                    select: 'name email' // Select only the fields you need from the user
                }
            }).lean();

        // Further logic to fetch predictions and aggregate data can be added here
        
        const studentIds = classrooms.flatMap(c => c.students.map(s => s._id));

        const predictions = await Prediction.find({ student_id: { $in: studentIds } }).lean();
        const highRiskCount = predictions.filter(p => p.ml_output && p.ml_output.risk_category === 'Needs Attention').length;

        res.json({
            summary: {
                totalStudents: studentIds.length,
                highRiskCount,
                // Avg attendance would require more complex aggregation
            },
            classrooms
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch dashboard data.', error: error.message });
    }
});


// ----------------------------------------
// SERVER START
// ----------------------------------------
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

