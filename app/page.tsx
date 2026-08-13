import type { Metadata } from "next";
import { LostExperience } from "@/components/lost/LostExperience";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return <LostExperience />;
}
