import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mb-6 text-4xl font-bold md:text-6xl">
          Welcome To Simple Blog
        </h1>

        <h2 className="text-muted-foreground mb-8 text-xl md:text-2xl">
          Stories, insights, and ideas from around the world
        </h2>

        <p className="text-muted-foreground mx-auto mb-10 max-w-2xl text-lg md:text-xl">
          Dive into a curated collection of articles covering lifestyle,
          technology, creativity, travel, and more. Discover fresh perspectives
          and inspiring stories updated regularly.
        </p>

        <div className="space-x-4">
          <Button size="lg">
            <Link href="/dashboard">Dashboard</Link>
          </Button>
          <Button size="lg" variant="outline">
            <Link href="/contact">Contact</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
