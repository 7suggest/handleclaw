"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { Card, Button } from "@/components/ui";
import { useAuth } from "@/components/AuthProvider";

export default function PricingPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!user) {
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      // Send Firebase user details to the server to create the Stripe Session
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, uid: user.uid }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url; // Redirect to Stripe
      } else {
        alert("Error creating checkout session.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-950 py-20 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-4 text-zinc-100">
          Simple, transparent pricing
        </h1>
        <p className="text-zinc-400 mb-12">
          One-time fee for installation and setup. No hidden charges.
        </p>

        <Card className="max-w-md mx-auto p-8 border-red-600/30 relative overflow-hidden">
          <div className="text-left mb-6">
            <h3 className="text-2xl font-bold">Standard Setup</h3>
            <div className="mt-4 flex items-baseline text-5xl font-extrabold text-red-500">
              $50
              <span className="ml-1 text-xl font-medium text-zinc-500">
                USD
              </span>
            </div>
          </div>

          <ul className="space-y-4 text-left mb-8">
            {[
              "Cloud or Local Deployment",
              "OS Security Hardening",
              "Tailscale VPN Setup",
              "1x Custom Python Skill",
            ].map((feature, i) => (
              <li key={i} className="flex items-center text-sm text-zinc-300">
                <Check className="h-5 w-5 text-red-500 mr-3 shrink-0" />{" "}
                {feature}
              </li>
            ))}
          </ul>

          <Button
            className="w-full h-12"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : user
                ? "Pay via Stripe"
                : "Log In to Checkout"}
          </Button>
        </Card>
      </div>
    </div>
  );
}
