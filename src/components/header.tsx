import Link from "next/link";
import { Briefcase, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex items-center">
          <Briefcase className="h-6 w-6 mr-2 text-primary" />
          <span className="font-bold text-lg">Wintru</span>
        </div>
        <div className="flex-1 items-center space-x-4 hidden md:flex">
          <Button asChild variant="link" className="text-foreground">
            <Link href="/help-center">Wintru Help Center</Link>
          </Button>
          <Button asChild variant="link" className="text-foreground">
            <Link href="/careers">Wintru Careers</Link>
          </Button>
          <Button variant="link" className="text-foreground">Download Wintru App</Button>
          <Button variant="link" className="text-foreground">Wintru News</Button>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="destructive">
            <Download className="mr-2 h-4 w-4" />
            Download App
          </Button>
        </div>
      </div>
    </header>
  );
}
