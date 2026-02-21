import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function Dashboard() {
  const [user, setUser] = useState("");

  // Fetch logged-in user
  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch("http://localhost:5000/dashboard", {
        credentials: "include",
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data.username);
      } else {
        window.location.href = "/";
      }
    };

    fetchUser();
  }, []);

  const logout = async () => {
    await fetch("http://localhost:5000/logout", {
      credentials: "include",
    });

    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">

      <Card className="w-full max-w-md shadow-2xl bg-white border-0">

        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold text-green-600">
            ✅ Login Successful
          </CardTitle>

          <CardDescription>
            Authentication completed successfully
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6 text-center">

          {/* User */}
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">
              Logged in as
            </p>

            <p
              id="welcomeMsg"
              className="text-lg font-semibold text-blue-600 break-all"
            >
              {user || "User"}
            </p>
          </div>

          {/* Testing Message */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-700 font-medium">
              Login testing completed successfully 🎯
            </p>

            <p className="text-sm text-green-600 mt-1">
              You are securely authenticated and authorized to access the system.
            </p>
          </div>

          {/* Logout Button */}
          <Button
            id="logoutBtn"
            onClick={logout}
            className="w-full"
            variant="destructive"
            cursor =" pointer"
          >
            Logout
          </Button>

        </CardContent>
      </Card>
    </div>
  );
}