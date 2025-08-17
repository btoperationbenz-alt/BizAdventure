import { Header } from '@/components/header';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Cpu, Smartphone } from 'lucide-react';
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center container py-8">
        <Carousel className="w-full max-w-4xl">
          <CarouselContent>
            <CarouselItem>
              <Card>
                <CardContent className="flex aspect-video items-center justify-center p-0 relative">
                  <Image src="https://placehold.co/1200x675.png" alt="Hero Image" layout="fill" objectFit="cover" className="rounded-lg" data-ai-hint="business presentation" />
                  <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white p-4">
                    <h1 className="text-4xl md:text-6xl font-bold">Wintru Tutorial</h1>
                    <p className="mt-4 text-xl md:text-2xl">»»» Get ahead in the game «««</p>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem>
               <Card>
                <CardContent className="flex aspect-video items-center justify-center p-0 relative">
                  <Image src="https://placehold.co/1200x675.png" alt="Feature Image" layout="fill" objectFit="cover" className="rounded-lg" data-ai-hint="corporate office" />
                   <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white p-4">
                    <h1 className="text-4xl md:text-6xl font-bold">Unlock Your Potential</h1>
                    <p className="mt-4 text-xl md:text-2xl">New features available now</p>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>

        <div className="w-full max-w-4xl text-center my-8">
          <h2 className="text-2xl font-bold text-foreground">Wintru - Wintru Official Site - WINTRU SPORTS</h2>
        </div>

        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button variant="outline" className="h-16 text-lg bg-white/80 backdrop-blur-sm border-primary/50 hover:bg-white">
            <Cpu className="mr-2" />
            Wintru PC Version
          </Button>
          <Button variant="outline" className="h-16 text-lg bg-white/80 backdrop-blur-sm border-primary/50 hover:bg-white">
            <Smartphone className="mr-2" />
            Wintru Mobile Version
          </Button>
        </div>
      </main>
    </div>
  );
}
