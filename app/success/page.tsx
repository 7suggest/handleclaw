import { redirect } from "next/navigation";
import { stripe } from "@/lib/stripe";
import { Calendar, CheckCircle2 } from "lucide-react";
import { Card, Button } from "@/components/ui";
import Link from "next/link";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  // Next.js 15 requires searchParams to be awaited
  const params = await searchParams;

  if (!params.session_id) {
    redirect("/");
  }

  try {
    // Verify the session is actually paid via Stripe API
    const session = await stripe.checkout.sessions.retrieve(params.session_id);
    if (session.payment_status !== "paid") {
      redirect("/");
    }
  } catch (err) {
    redirect("/");
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-950 py-12 px-4 flex items-center justify-center">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/20 text-red-500 mb-6">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold text-zinc-100 mb-4">
            Payment Successful!
          </h1>
          <p className="text-zinc-400">
            Your order is confirmed. Schedule your installation below.
          </p>
        </div>

        <Card className="p-8 text-center border-dashed border-zinc-800">
          <Calendar className="h-12 w-12 text-zinc-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-4">Schedule Consultation</h3>
          <p className="text-zinc-500 text-sm mb-6">
            You would embed Cal.com here.
          </p>
          <Link href="/">
            <Button variant="outline">Return Home</Button>
          </Link>
        </Card>
      </div>
    </div>
  );
}
