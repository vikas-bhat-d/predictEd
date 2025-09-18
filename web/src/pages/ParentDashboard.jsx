import DashboardLayout from "@/layout/DashboardLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const ParentDashboard = () => {
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <DashboardLayout role="parent" onLogout={handleLogout}>
      <Card>
        <CardHeader>
          <CardTitle>Child’s Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Name: Aarav Kumar</p>
          <p className="text-sm">Attendance: 85%</p>
          <p className="text-sm">Risk Status: Needs Attention</p>
        </CardContent>
      </Card>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 text-sm">
            <li>Encourage regular Math practice.</li>
            <li>Ensure attendance stays above 90%.</li>
            <li>Monitor study schedule.</li>
          </ul>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default ParentDashboard;
