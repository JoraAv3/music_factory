import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Music Factory",
  description: "AI Agent Platform for music, video, and content",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
