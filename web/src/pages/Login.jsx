import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap, Users, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    // Mock login (replace with Supabase auth later)
    if (role && email && password) {
      localStorage.setItem("userRole", role);
      localStorage.setItem("userEmail", email);
      navigate(`/${role}-dashboard`);
    }
  };

  const getRoleIcon = (roleType) => {
    switch (roleType) {
      case "teacher": return <GraduationCap className="h-5 w-5" />;
      case "student": return <User className="h-5 w-5" />;
      case "parent": return <Users className="h-5 w-5" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4 text-primary">
            <GraduationCap className="h-8 w-8" />
            <h1 className="text-3xl font-bold">PredictEd</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Student Performance Tracking Platform
          </p>
        </div>

        {/* Login Card */}
        <Card className="shadow-md border border-border">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Welcome Back</CardTitle>
            <CardDescription className="text-center">
              Sign in to access your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Role Select */}
            <div className="space-y-2">
              <Label htmlFor="role">Select Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="teacher">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" /> Teacher
                    </div>
                  </SelectItem>
                  <SelectItem value="student">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" /> Student
                    </div>
                  </SelectItem>
                  <SelectItem value="parent">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" /> Parent
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-background"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="bg-background"
              />
            </div>

            {/* Login Button */}
            <Button
              onClick={handleLogin}
              className="w-full"
              disabled={!role || !email || !password}
            >
              {role && getRoleIcon(role)}
              <span className="ml-2">
                Sign In as {role ? role.charAt(0).toUpperCase() + role.slice(1) : "User"}
              </span>
            </Button>

            {/* Demo Note */}
            <div className="text-center text-sm text-muted-foreground">
              Demo Accounts → teacher@demo.com / student@demo.com / parent@demo.com  
              <br /> Password: demo123
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
