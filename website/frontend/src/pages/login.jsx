import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Login() {
  const [identifier, setIdentifier] = useState(""); // username OR email
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password }),
    });

    if (res.ok) navigate("/dashboard");
    else alert("Invalid credentials");
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-900">
      <Card className="w-96 p-6 space-y-4 bg-white shadow-xl">

        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">
            Login
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          {/* Username OR Email */}
          <Input
            id="identifier"
            placeholder="Username or Email"
            onChange={(e) => setIdentifier(e.target.value)}
          />

          {/* Password */}
          <Input
            id="password"
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Login Button */}
          <Button
            id="loginBtn"
            onClick={handleLogin}
            className="w-full"
          >
            Login
          </Button>

          {/* Register Link */}
          <p className="text-center text-sm">
            No account?{" "}
            <Link to="/register" className="text-blue-500">
              Register
            </Link>
          </p>

        </CardContent>
      </Card>
    </div>
  );
}