import { Briefcase, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex items-center">
          <Briefcase className="h-6 w-6 mr-2 text-primary" />
          <span className="font-bold text-lg">BizAdventure</span>
        </div>
        <div className="flex-1 items-center space-x-4 hidden md:flex">
          <Button variant="link" className="text-foreground">充值提款帮助</Button>
          <Button variant="link" className="text-foreground">开云体育招聘</Button>
          <Button variant="link" className="text-foreground">开云体育下载APP</Button>
          <Button variant="link" className="text-foreground">开云体育资讯</Button>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Button variant="destructive">
            <Download className="mr-2 h-4 w-4" />
            下载APP
          </Button>
        </div>
      </div>
    </header>
  );
}
