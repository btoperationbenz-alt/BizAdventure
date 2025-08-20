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
        <div className="flex-1 flex items-center justify-center md:justify-start space-x-2 md:space-x-4">
          <Button asChild variant="link" className="text-foreground text-xs md:text-sm px-1 md:px-4">
            <Link href="/help-center">Help Center</Link>
          </Button>
          <Button asChild variant="link" className="text-foreground text-xs md:text-sm px-1 md:px-4">
            <Link href="/careers">Careers</Link>
          </Button>
          <Button asChild variant="link" className="text-foreground text-xs md:text-sm px-1 md:px-4">
            <Link href="/news">News</Link>
          </Button>
        </div>
        <div className="flex items-center justify-end space-x-2">
          <Link href="https://heylink.me/truspin" target="_blank">
            <Button>Join Now</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
