import type { Metadata } from "next";
import { Closing } from "@/components/home/Closing";
import { Divisions } from "@/components/home/Divisions";
import { Hero } from "@/components/home/Hero";
import { Numbers } from "@/components/home/Numbers";
import { Portfolio } from "@/components/home/Portfolio";
import { Storytelling } from "@/components/home/Storytelling";
import { Strategy } from "@/components/home/Strategy";
import { Tenants } from "@/components/home/Tenants";
import { pageMeta } from "@/data/site";

export const metadata: Metadata = pageMeta.home;

export default function HomePage() {
  return (
    <>
      <Hero />
      <Storytelling />
      <Tenants />
      <Strategy />
      <Numbers />
      <Divisions />
      <Portfolio />
      <Closing />
    </>
  );
}
