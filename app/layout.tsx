// app/layout.tsx
import "./globals.css"; // Import Tailwind styles

export const metadata = {
  title: "My Next App",
  description: "A Next.js + Tailwind scratch project",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-zinc-50 font-sans dark:bg-black">{children}</body>
    </html>
  );
}