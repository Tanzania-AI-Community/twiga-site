"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { adminLogin } from "@/lib/actions";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CircleAlert, Lock, User } from "lucide-react";
import { toast } from "sonner";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Signing in..." : "Sign In"}
    </Button>
  );
}

export function AdminLogin({ loginFailed = false }: { loginFailed?: boolean }) {
  const [error, setError] = useState<string | null>(
    loginFailed ? "Login failed" : null
  );

  async function handleSubmit(formData: FormData) {
    setError(null);
    const result = await adminLogin(formData);

    if (result?.error) {
      setError(result.error);
      toast.error(result.error);
    }
  }

  return (
    <div className="min-h-screen bg-twiga-cream flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-twiga-forest-pale rounded-full flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-twiga-forest" />
          </div>
          <CardTitle className="text-2xl font-semibold text-twiga-forest">
            Twiga Admin
          </CardTitle>
          <p className="text-twiga-text-muted">
            Sign in to access the admin dashboard
          </p>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Username
              </Label>
              <Input
                id="username"
                name="username"
                type="text"
                required
                placeholder="Enter username"
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Password
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                placeholder="Enter password"
                className="w-full"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 text-sm text-twiga-text bg-twiga-cream p-3 rounded-md">
                <CircleAlert className="mt-0.5 h-4 w-4 flex-none" aria-hidden />
                {error}
              </div>
            )}

            <SubmitButton />
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
