import Link from "next/link";
import { Briefcase, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex items-center">
          <Briefcase className="h-6 w-6 mr-2 text-primary" />
          <Link href="/" className="font-bold text-lg">Wintru</Link>
        </div>
        <div className="flex-1 items-center space-x-4 hidden md:flex">
          <Button asChild variant="link" className="text-foreground">
            <Link href="/help-center">Wintru Help Center</Link>
          </Button>
          <Button asChild variant="link" className="text-foreground">
            <Link href="/careers">Wintru Careers</Link>
          </Button>
          <Button asChild variant="link" className="text-foreground">
            <Link href="/news">Wintru News</Link>
          </Button>
        </div>
        <div className="flex items-center justify-end space-x-2">
          <Button>Join Now</Button>
        </div>
      </div>
    </header>
  );
}
