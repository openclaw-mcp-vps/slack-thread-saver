import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slack Thread Saver – Save & Search Slack Threads",
  description: "Chrome extension that saves Slack threads to a personal searchable knowledge base with tags, notes, and full-text search."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1023e91a-4f85-4a29-8a01-949e48904599"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
