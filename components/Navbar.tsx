"use client";

import Link from "next/link";
import { Terminal, LogOut } from "lucide-react";
import { Button } from "./ui";
import { useAuth } from "./AuthProvider";

export const Navbar = () => {
  const { user, loading, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Terminal className="h-6 w-6 text-red-500" />
          <span className="font-bold text-lg tracking-tight text-zinc-100">
            handle<span className="text-red-500">claw</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400"></nav>
        <div className="flex items-center gap-4">
          {!loading && user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-400 hidden sm:inline-block">
                {user.email}
              </span>
              <Button variant="outline" onClick={logout} className="gap-2">
                <LogOut className="h-4 w-4" /> Logout
              </Button>
            </div>
          ) : !loading && !user ? (
            <>
              <Link href="/login" className="hidden sm:inline-block">
                <Button variant="ghost">Log in</Button>
              </Link>
              <Link href="/login">
                <Button>Get Started</Button>
              </Link>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
};
