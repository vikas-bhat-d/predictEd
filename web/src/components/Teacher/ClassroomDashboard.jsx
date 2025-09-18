import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Upload, Eye } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import ClassroomDashboardLayout from "../../layout/ClassroomDashboardLayout"
import DashboardLayout from "../../layout/DashboardLayout"

const students = [
  { id: "2024001", name: "Arjun Sharma", attendance: 95, exam: 88, risk: "Safe" },
  { id: "2024002", name: "Priya Patel", attendance: 78, exam: 72, risk: "Needs Attention" },
  { id: "2024003", name: "Rahul Kumar", attendance: 65, exam: 58, risk: "High Risk" },
  { id: "2024004", name: "Anjali Singh", attendance: 92, exam: 85, risk: "Safe" },
  { id: "2024005", name: "Vikram Reddy", attendance: 82, exam: 76, risk: "Needs Attention" },
]

export default function ClassroomDashboard() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState("")
  const fileInputRef = useRef(null)

  const handleAddStudent = () => {
    console.log("Adding student with email:", email)
    setEmail("")
    setOpen(false)
  }

  const handleUploadClick = () => {
    fileInputRef.current.click()
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file) { 
      console.log("File uploaded:", file.name)
    }
  }

  return (
    <ClassroomDashboardLayout>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto bg-gray-50 space-y-6">
        {/* Header */}
        <header className="flex justify-end items-center">
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-semibold text-gray-800">Dr. Sarah Johnson</p>
              <p className="text-sm text-gray-500">Mathematics Teacher</p>
            </div>
            <Button variant="outline" className="hover:bg-red-500 hover:text-white transition-colors">
              Sign Out
            </Button>
          </div>
        </header>

        {/* Classroom Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Mathematics Grade 10A</h2>
            <p className="text-sm text-gray-500">
              Manage your classroom and track student performance
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              className="flex items-center gap-2 hover:scale-105 transition-transform"
              onClick={handleUploadClick}
            >
              <Upload size={16} /> Upload Results
            </Button>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              onChange={handleFileChange}
              accept=".csv,.xlsx,.xls"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Total Students</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">5</p>
              <p className="text-xs text-green-600">+2 from last month</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Average Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">82%</p>
              <p className="text-xs text-green-600">+3% from last month</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Average Score</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">76%</p>
              <p className="text-xs text-green-600">+5% from last exam</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Students at Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">1</p>
              <p className="text-xs text-red-600">Needs immediate attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Student Overview */}
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Student Overview</h3>
            <p className="text-sm text-gray-500">
              Manage and monitor all students in your classroom
            </p>
          </div>

          <div className="flex gap-5">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2 hover:scale-105 transition-transform">
                  <Plus size={16} /> Add Student
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Student by Email</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <Input
                    type="email"
                    placeholder="Enter student email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full"
                  />
                </div>
                <DialogFooter>
                  <Button onClick={handleAddStudent}>Add Student</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Button
              className="flex items-center gap-2 hover:scale-105 transition-transform"
              onClick={handleUploadClick}
            >
              <Upload size={16} /> Add Students
            </Button>
          </div>
        </div>

        {/* Student Table */}
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
          <Table className="w-full min-w-[800px]">
            <TableHeader>
              <TableRow className="bg-gray-100">
                <TableHead>Roll No</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Last Exam</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((s) => (
                <TableRow
                  key={s.id}
                  className="hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <TableCell>{s.id}</TableCell>
                  <TableCell>{s.name}</TableCell>
                  <TableCell>
                    <Badge
                      className={`${
                        s.attendance >= 85
                          ? "bg-blue-100 text-blue-700"
                          : s.attendance >= 70
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {s.attendance}%
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`${
                        s.exam >= 85
                          ? "bg-blue-100 text-blue-700"
                          : s.exam >= 70
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {s.exam}%
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`${
                        s.risk === "Safe"
                          ? "bg-green-100 text-green-700"
                          : s.risk === "Needs Attention"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {s.risk}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="link"
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                    >
                      <Eye size={16} /> View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </ClassroomDashboardLayout>
  )
}
