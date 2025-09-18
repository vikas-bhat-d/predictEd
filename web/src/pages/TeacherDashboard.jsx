import DashboardLayout from "@/layout/DashboardLayout";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";
import RiskDonutChart from "../components/RiskDonutChart";

// Dummy data
const classrooms = [
  {
    _id: "C001",
    name: "Class 10A",
    students: [
      {
        _id: "S001",
        name: "Aarav Kumar",
        roll_no: 101,
        attendance: 85,
        prediction: { risk_category: "Safe", risk_score: 20 },
      },
      {
        _id: "S002",
        name: "Meera Singh",
        roll_no: 102,
        attendance: 72,
        prediction: { risk_category: "Needs Attention", risk_score: 55 },
      },
      {
        _id: "S003",
        name: "Rahul Jain",
        roll_no: 103,
        attendance: 60,
        prediction: { risk_category: "High Risk", risk_score: 80 },
      },
    ],
  },
  {
    _id: "C002",
    name: "Class 10B",
    students: [
      {
        _id: "S004",
        name: "Neha Verma",
        roll_no: 104,
        attendance: 90,
        prediction: { risk_category: "Safe", risk_score: 15 },
      },
      {
        _id: "S005",
        name: "Rohan Mehta",
        roll_no: 105,
        attendance: 65,
        prediction: { risk_category: "High Risk", risk_score: 75 },
      },
    ],
  },
];

const COLORS = ["#4ade80", "#facc15", "#f87171"]; // Safe, Needs Attention, High Risk

export default function TeacherDashboard() {
  const allStudents = classrooms.flatMap((c) => c.students);
  const totalStudents = allStudents.length;

  const riskCounts = {
    Safe: allStudents.filter((s) => s.prediction.risk_category === "Safe")
      .length,
    "Needs Attention": allStudents.filter(
      (s) => s.prediction.risk_category === "Needs Attention"
    ).length,
    "High Risk": allStudents.filter(
      (s) => s.prediction.risk_category === "High Risk"
    ).length,
  };

  const avgAttendance = Math.round(
    allStudents.reduce((sum, s) => sum + s.attendance, 0) / totalStudents
  );

const riskColorMap = [
  "var(--chart-3)",
  "var(--chart-1)",
  "var(--chart-2)",
];

  const pieData = Object.keys(riskCounts).map((key) => ({
    name: key,
    value: riskCounts[key],
    fill: riskColorMap[key] || "hsl(var(--chart-4))", // fallback color
  }));

  const barData = allStudents.map((s) => ({
    name: s.name,
    attendance: s.attendance,
  }));

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const chartConfig = {
    "Safe": { label: "Safe", color: riskColorMap[0] },
    "Needs Attention": { label: "Needs Attention", color: riskColorMap[1] },
    "High Risk": { label: "High Risk", color: riskColorMap[2] },
  };

  return (
    <DashboardLayout role="teacher" onLogout={handleLogout}>
      {/* Summary Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Students</CardTitle>
          </CardHeader>
          <CardContent>{totalStudents}</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Average Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Progress value={avgAttendance} className="w-[120px]" />
              <span>{avgAttendance}%</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>High Risk Students</CardTitle>
          </CardHeader>
          <CardContent>{riskCounts["High Risk"]}</CardContent>
        </Card>
      </div>

      {/* Risk Distribution Donut Chart */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Risk Distribution</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[350px]"
          >
            <RiskDonutChart  COLORS={riskColorMap} pieData={pieData}/>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Attendance % per Student</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{ attendance: { label: "Attendance", color: "#4f46e5" } }}
            className="w-full h-72"
          >
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="attendance" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Student Table */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>All Students</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Roll No</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Classroom</TableHead>
                <TableHead>Attendance %</TableHead>
                <TableHead>Risk</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allStudents.map((student) => {
                const classroom = classrooms.find((c) =>
                  c.students.some((s) => s._id === student._id)
                );
                return (
                  <TableRow key={student._id}>
                    <TableCell>{student.roll_no}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{classroom.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={student.attendance}
                          className="w-[120px]"
                        />
                        <span>{student.attendance}%</span>
                      </div>
                    </TableCell>
                    <TableCell>{student.prediction.risk_category}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
