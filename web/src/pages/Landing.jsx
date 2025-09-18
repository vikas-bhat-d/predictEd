import { GraduationCap, BarChart3, Users, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center px-6 py-4 border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold">PredictEd</h1>
        </div>
        <Button
          onClick={() => navigate("/login")}
          variant="default"
        >
          Get Started
        </Button>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center text-center py-20 px-4">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          Predict. Explain. Support.
          <span className="block text-muted-foreground text-2xl md:text-3xl mt-4">
            AI-powered Student Performance Tracking
          </span>
        </h2>
        <p className="max-w-2xl text-lg text-muted-foreground mb-8">
          PredictEd helps teachers, parents, and students turn marks & attendance
          into actionable insights using Machine Learning & LLM explanations.
        </p>
        <Button
          onClick={() => navigate("/login")}
          size="lg"
        >
          Try Demo
        </Button>
      </section>

      {/* Features */}
      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 px-8 pb-20">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <BarChart3 className="h-5 w-5" /> Risk Prediction
            </CardTitle>
          </CardHeader>
          <CardContent>
            Identify at-risk students with predictive ML models.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Users className="h-5 w-5" /> Role-based Dashboards
            </CardTitle>
          </CardHeader>
          <CardContent>
            Teachers, Students, and Parents each get tailored insights.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <GraduationCap className="h-5 w-5" /> AI Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            Personalized tutorials, practice tests, and learning plans.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Bell className="h-5 w-5" /> Real-time Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            Stay updated with email & phone notifications instantly.
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-border">
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} PredictEd. Empowering Education with AI.
        </p>
      </footer>
    </div>
  );
};

export default Landing;
