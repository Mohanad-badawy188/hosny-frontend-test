import type { Metadata } from "next";
import { noIndexRobots } from "@/lib/robots-metadata";

export const metadata: Metadata = {
  robots: noIndexRobots,
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
