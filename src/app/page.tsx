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
import { Cpu, Smartphone, Tv } from 'lucide-react';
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
                    <h1 className="text-4xl md:text-6xl font-bold">Welcome Papua New Guinea</h1>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem>
               <Card>
                <CardContent className="flex aspect-video items-center justify-center p-0 relative">
                  <Image src="https://placehold.co/1200x675.png" alt="Feature Image" layout="fill" objectFit="cover" className="rounded-lg" data-ai-hint="corporate office" />
                   <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white p-4">
                    <h1 className="text-4xl md:text-6xl font-bold">To join Wintru</h1>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>

        <div className="w-full max-w-4xl text-center my-8">
          <h2 className="text-2xl font-bold text-foreground">Wintru - Wintru Official Site - WINTRU GAMES</h2>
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

        <div className="w-full max-w-4xl mt-12 text-left">
            <p className="text-muted-foreground mb-8">
              Wintru has become a leading player in the entertainment market in recent years. So, what about the quality and reputation of our brand? Read the detailed and objective review below to help you make an informed choice!
            </p>

            <h2 className="text-3xl font-bold mb-4">Wintru - An Introduction to Online Gaming</h2>

            <p className="mb-4 text-muted-foreground">
              Wintru is an entertainment brand created by the M.A.N Entertainment group, currently attracting significant attention in Papua New Guinea. Since its launch, the brand has obtained a legal operating license issued by the Philippine government and has also received the Safe Gaming Certification from the Asian Gaming and Entertainment Supervisory Committee (NCGAC).
            </p>

            <p className="text-muted-foreground">
              Recent statistics show that Wintru has always featured a large number of top-tier online games. Here, members can experience a variety of diverse games with rich features. The brand promises not only to provide users with a luxurious and unique entertainment space but also to offer generous returns after placing bets.
            </p>
        </div>
        
        <div className="w-full max-w-4xl mt-12">
            <Card>
                <CardContent className="flex aspect-video items-center justify-center p-0 relative rounded-lg">
                    <Image src="https://placehold.co/1200x675.png" alt="Live Stream" layout="fill" objectFit="cover" className="rounded-lg" data-ai-hint="female streamer game" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-8 flex flex-col justify-end text-white">
                        <h2 className="text-4xl md:text-6xl font-bold mb-2">Spin & Win</h2>
                        <h3 className="text-3xl md:text-5xl font-bold mb-4">Jackpot Slots</h3>
                        <p className="text-md md:text-lg mb-4">Free Credit K88 Bonus</p>
                        <Button variant="destructive" size="lg" className="max-w-xs">
                            Wintru.bet
                        </Button>
                    </div>
                </CardContent>
            </Card>
            <p className="text-center text-muted-foreground mt-2">
                Wintru in Papua New Guinea
            </p>
        </div>

        <div className="w-full max-w-4xl mt-12 text-left">
            <h2 className="text-3xl font-bold mb-4">Wintru - A Trusted Name in Papua New Guinea</h2>

            <p className="mb-4 text-muted-foreground">
              In the highly competitive market of numerous online gaming brands, Wintru has always been considered a trusted and well-known entertainment venue in Papua New Guinea because:
            </p>

            <h3 className="text-2xl font-bold mb-3">Simple and Unique Wintru Interface</h3>

            <p className="mb-4 text-muted-foreground">
              The interface design of this gaming website is simple and easy to use, making it convenient for all players. The harmonious combination of color schemes and layout still demonstrates a first-class standard of online entertainment.
            </p>
            
            <p className="text-muted-foreground">
              The organization of promotional information and game catalogs ensures that the information is clear and neatly arranged, so even novice players can easily find and operate it without extra guidance.
            </p>
        </div>

        <div className="w-full max-w-4xl mt-12">
            <Card>
                <CardContent className="flex aspect-video items-center justify-center p-0 relative rounded-lg">
                    <Image src="https://placehold.co/1200x675.png" alt="Promotional banner" layout="fill" objectFit="cover" className="rounded-lg" data-ai-hint="female model finance app" />
                    <div className="absolute inset-0 bg-black/10 p-8 flex flex-col justify-center items-start text-primary-foreground">
                        <div className="w-full flex justify-between items-center">
                            <div className="text-white">
                                <h2 className="text-5xl md:text-7xl font-bold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Balance Boost</h2>
                                <h3 className="text-4xl md:text-6xl font-bold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Leading the Way</h3>
                                <p className="text-lg md:text-xl mt-4" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>Up to 12% Interest, Unlimited Earnings</p>
                            </div>
                            <div className="hidden md:block bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-lg text-center text-foreground">
                                <p className="font-bold text-lg">Get Ahead in Earnings</p>
                                <Button variant="destructive" size="lg" className="mt-4">
                                    Withdraw Now
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <p className="text-center text-muted-foreground mt-2">
              A gaming website with a simple and unique interface
            </p>
        </div>

      </main>
    </div>
  );
}
