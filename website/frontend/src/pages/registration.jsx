import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");     // NEW
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }), // UPDATED
    });

    if (res.ok) {
      alert("Registered successfully");
      navigate("/");
    } else {
      alert("User already exists");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-900">

      <Card className="w-96 p-6 space-y-4 bg-white shadow-xl">

        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Create Account
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          {/* Username */}
          <Input
            id="regUsername"
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* Email */}
          <Input
            id="regEmail"
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <Input
            id="regPassword"
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Register Button */}
          <Button
            id="registerBtn"
            onClick={handleRegister}
            className="w-full"
          >
            Register
          </Button>

          {/* Login Link */}
          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link to="/" className="text-blue-500">
              Login
            </Link>
          </p>

        </CardContent>
      </Card>
    </div>
  );
}