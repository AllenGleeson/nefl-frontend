import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About | SFL",
  description: "The story of the Summit Football League: over four decades of community football.",
};

export default function AboutPage() {
  return <About />;
}
