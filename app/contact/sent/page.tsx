import Link from "next/link";

export const metadata = {
  title: "Message sent",
  robots: { index: false },
};

export default function ContactSent() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background p-6 text-center text-secondary">
      <h1 className="text-3xl font-medium">Thank you for your message!</h1>
      <Link href="/#contact" className="underline underline-offset-4">
        Return to the portfolio
      </Link>
    </main>
  );
}
