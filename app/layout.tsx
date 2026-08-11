import type { ReactNode } from "react";
import type { Metadata } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import QueryProvider from "@/providers/query-provider";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AgentScope",
    template: "%s | AgentScope",
  },
  description: "Monitor AI agent runs, evaluations, traces, datasets, and alerts.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <QueryProvider>{children}</QueryProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
