import "@/styles/globals.css";
import { Navbar } from "@/components/Navbar";
import { AuthProvider } from "@/components/AuthProvider";

export const metadata = {
  title: "HandleClaw | OpenClaw AI Agent Management",
  description: "Deploy and secure your OpenClaw agents.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <AuthProvider>
          <Navbar />
          <main className="grow">{children}</main>
          <footer className="border-t border-zinc-800 bg-zinc-950 py-8">
            <div className="container mx-auto px-4 text-center text-sm text-zinc-500">
              handleclaw.com © {new Date().getFullYear()}
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
