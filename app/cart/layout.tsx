import type { Metadata } from "next";
import { noIndexRobots } from "@/lib/robots-metadata";

export const metadata: Metadata = {
  robots: noIndexRobots,
};

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
