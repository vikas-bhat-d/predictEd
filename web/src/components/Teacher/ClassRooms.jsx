import { useNavigate } from "react-router-dom"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import ClassroomDashboardLayout from "../../layout/ClassroomDashboardLayout"
// import ClassRoomSideBar from "../SideBars/ClassRoomSideBar"

const classrooms = [
  {
    id: "bda",
    title: "Big Data Analytics(BDA)",
    sem: "ISE VII SEM-2025",
    teacher: "Jagadeesha M",
    avatar: "",
    bgColor: "bg-orange-400",
  },
  {
    id: "ise7",
    title: "7Sem ISE-2025-26",
    sem: "ISE-7th Sem",
    teacher: "G P Hegde",
    avatar: "",
    bgColor: "bg-green-400",
  },
  {
    id: "dl7",
    title: "Deep learning-7th sem",
    sem: "7th Sem",
    teacher: "Ashwini B",
    avatar: "",  
    bgColor: "bg-blue-500",
  },
  {
    id: "miniV",
    title: "Mini-Project-V Sem-2025",
    sem: "ISE",
    teacher: "G P Hegde",
    avatar: "",
    bgColor: "bg-gray-700",
  },
]

export default function ClassRooms() {
  const navigate = useNavigate()

  const handleCardClick = (id) => {
    navigate(`/teacher/classrooms/dashboard`)
  }

  return (
    <ClassroomDashboardLayout>
    <div className="flex h-screen w-full">
      

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto bg-gray-50">
        {/* Add Classroom Button */}
        <div className="flex justify-end mb-4">
          <Button className="flex items-center gap-2">
            <Plus size={16} /> Add Classroom
          </Button>
        </div>

        {/* Classroom Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {classrooms.map((c) => (
            <Card
              key={c.id}
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleCardClick(c.id)}
            >
              <CardHeader className={`${c.bgColor} text-white rounded-t-lg p-4`}>
                <CardTitle className="text-sm font-semibold">{c.title}</CardTitle>
                <p className="text-xs mt-1">{c.sem}</p>
              </CardHeader>
              <CardContent className="h-24 flex items-end justify-between p-4">
                <div className="text-sm text-gray-700">{c.teacher}</div>
                <div>
                  {c.avatar ? (
                    <img
                      src={c.avatar}
                      alt={c.teacher}
                      className="w-8 h-8 rounded-full border border-white"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center text-white font-semibold">
                      {c.teacher
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between p-4 border-t">
                <Button variant="outline" size="sm">
                  View Students
                </Button>
                <Button variant="outline" size="sm">
                  Resources
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
    </ClassroomDashboardLayout>
  )
}
