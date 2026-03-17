"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider, appleProvider } from "@/lib/firebase";
import { Terminal } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { useAuth } from "@/components/AuthProvider";

export default function LoginPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [error, setError] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      router.push("/pricing");
    }
  }, [user, router]);

  const handleLogin = async (provider: any) => {
    try {
      setError("");
      await signInWithPopup(auth, provider);
      // user useEffect will trigger the redirect
    } catch (err: any) {
      setError(err.message || "Failed to log in.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-zinc-950">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <Terminal className="h-10 w-10 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-zinc-100">
            Welcome to HandleClaw
          </h1>
          <p className="text-zinc-400 mt-2">Sign in to securely checkout.</p>
        </div>

        {error && (
          <p className="text-red-500 text-sm text-center mb-4">{error}</p>
        )}

        <div className="space-y-4">
          <Button
            onClick={() => handleLogin(googleProvider)}
            variant="outline"
            className="w-full h-12 flex items-center justify-center gap-3"
          >
            Continue with Google
          </Button>
          <Button
            onClick={() => handleLogin(appleProvider)}
            variant="outline"
            className="w-full h-12 flex items-center justify-center gap-3"
          >
            Continue with Apple
          </Button>
        </div>
      </Card>
    </div>
  );
}
