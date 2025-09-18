import DashboardLayout from "@/layout/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const StudentDashboard = () => {
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <DashboardLayout role="student" onLogout={handleLogout}>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>My Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={82} />
            <p className="mt-2 text-sm text-muted-foreground">82% attendance</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Risk Status</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-medium text-green-600">Safe</p>
          </CardContent>
        </Card>
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Exams</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>Math: 78%</li>
            <li>English: 72%</li>
            <li>Science: 69%</li>
          </ul>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default StudentDashboard;
