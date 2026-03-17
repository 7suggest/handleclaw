import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  const body = await req.text();

  // Await headers() because it's async
  const hdrs = await headers();
  const signature = hdrs.get("stripe-signature"); // now TypeScript is happy

  if (!signature) {
    return new NextResponse("Missing Stripe signature", { status: 400 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const firebaseUid = session.metadata?.userId;
    console.log(`Payment successful for Firebase User: ${firebaseUid}`);
  }

  return new NextResponse("OK", { status: 200 });
}