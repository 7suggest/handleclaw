import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  try {
    // Because Firebase Client Auth is stateless on the server by default,
    // we take the email and UID securely passed from the client fetch call.
    const { email, uid } = await req.json();

    if (!email || !uid) {
      return new NextResponse("Missing user data", { status: 400 });
    }

    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: "HandleClaw Standard Setup" },
            unit_amount: 5000, // $50.00
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      metadata: { userId: uid }, // Attach Firebase UID for webhooks
      // Pass session_id back to verify on success page
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
    });

    return NextResponse.json({ url: stripeSession.url });
  } catch (error) {
    console.error("Stripe Error:", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
