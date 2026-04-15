import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Alert, AlertDescription } from "../ui/alert";
import { Eye, EyeOff, Lock, User, AlertCircle } from "lucide-react";
import aeroLogo from "figma:asset/f584f94c9a359d86efde32a4c280ff13b2839173.png";

interface LoginPageProps {
  onLogin: (username: string, password: string) => boolean;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate authentication delay
    setTimeout(() => {
      const success = onLogin(username, password);
      if (!success) {
        setError("Invalid username or password. Please try again.");
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="hidden lg:flex flex-col items-center justify-center space-y-6">
          <img 
            src={aeroLogo} 
            alt="Aero Freight Company" 
            className="w-full max-w-md"
          />
          <div className="text-center space-y-4">
            <h2 className="text-gray-800">Enterprise Resource Planning System</h2>
            <p className="text-gray-600">
              Comprehensive Logistics & Freight Management Platform
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              <div className="px-4 py-2 bg-green-100 rounded-lg text-green-800">
                Freight Forwarding
              </div>
              <div className="px-4 py-2 bg-blue-100 rounded-lg text-blue-800">
                Warehouse Management
              </div>
              <div className="px-4 py-2 bg-purple-100 rounded-lg text-purple-800">
                Customs Clearance
              </div>
              <div className="px-4 py-2 bg-orange-100 rounded-lg text-orange-800">
                Transportation
              </div>
              <div className="px-4 py-2 bg-teal-100 rounded-lg text-teal-800">
                Real Estate (CCQ)
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <Card className="p-8 shadow-xl">
          <div className="mb-8 text-center lg:hidden">
            <img 
              src={aeroLogo} 
              alt="Aero Freight Company" 
              className="w-full max-w-xs mx-auto mb-4"
            />
          </div>

          <div className="mb-6">
            <h1 className="text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to access your dashboard</p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="username">Username</Label>
              <div className="relative mt-1">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10"
                  placeholder="Enter your username"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-green-600 hover:bg-green-700"
              disabled={isLoading}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </Card>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 text-center text-gray-500">
        <p>© 2025 Aero Freight Co. Ltd. All rights reserved.</p>
      </div>
    </div>
  );
}