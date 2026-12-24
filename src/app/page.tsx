import HeroSection from "@/components/HeroSection";
import { cacheLife } from "next/cache";

async function getCopyrightYear() {
  "use cache";
  cacheLife("hours");
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
  }).format(new Date());
}

export default async function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background font-inter text-foreground">
      <HeroSection copyrightYear={await getCopyrightYear()} />
    </main>
  );
}
