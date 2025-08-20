
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Cpu, Smartphone, Tv, ChevronRight, Gift, MonitorSmartphone, ShieldCheck, Wallet, Orbit, HelpCircle, Newspaper, BookUser, LogIn, Headset, Download } from 'lucide-react';
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function Home() {
  const [activeTab, setActiveTab] = useState('SLOT');

  const newsArticles = [
    {
      date: { day: '18', month: 'Aug' },
      title: 'Wintru Launches New High-Roller Slot Tournament',
      description: 'Compete for massive prizes in our exclusive new slot tournament. Are you ready to spin and win?',
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,w_400,h_300/v1755677388/raw_t4zrpy.png',
      hint: 'casino tournament prize'
    },
    {
      date: { day: '17', month: 'Aug' },
      title: 'Inside Wintru LIVE: A Behind-the-Scenes Look',
      description: 'Meet our professional dealers and discover the magic behind our immersive live casino experience.',
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,w_400,h_300/v1755677621/raw_bmsvj2.png',
      hint: 'casino dealer smiling'
    },
    {
      date: { day: '16', month: 'Aug' },
      title: 'Get Ready for the Wintru Sports Super Weekend',
      description: 'Boosted odds and special promotions on all major league games this weekend. Don\'t miss out!',
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,w_400,h_300/v1755678572/raw_p3yrsv.png',
      hint: 'stadium lights night'
    },
    {
      date: { day: '15', month: 'Aug' },
      title: 'Player Wins Record Jackpot on a Wintru Slot!',
      description: 'A lucky player from Port Moresby hit a life-changing jackpot. Could you be next?',
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,w_400,h_300/v1755678665/raw_cslcbj.png',
      hint: 'jackpot winner celebration'
    },
    {
      date: { day: '14', month: 'Aug' },
      title: 'Wintru App Update: New Features & Smoother Gameplay',
      description: 'We\'ve rolled out a new update for our mobile app with exciting features and performance improvements.',
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,h_300,w_400/v1755678759/raw_yckf6v.png',
      hint: 'mobile phone apps'
    },
    {
      date: { day: '13', month: 'Aug' },
      title: 'Explore the Newest Additions to Wintru Other Games',
      description: 'From Keno to unique arcade challenges, discover the latest fun games added to our collection.',
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,h_300,w_400/v1755678860/raw_zvbq11.png',
      hint: 'arcade games neon'
    },
    {
      date: { day: '12', month: 'Aug' },
      title: 'Wintru VIP Program: Exclusive Rewards Await',
      description: 'Learn about the perks and benefits of becoming a Wintru VIP member today.',
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,w_400,h_300/v1755678943/raw_rdtrk0.png',
      hint: 'luxury lifestyle rewards'
    },
    {
      date: { day: '11', month: 'Aug' },
      title: 'Responsible Gaming: Our Commitment at Wintru',
      description: 'Read about our dedication to providing a safe and responsible gaming environment for all our players.',
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,w_400,h_300/v1755679018/raw_ivwo4g.png',
      hint: 'support help concept'
    },
  ];

  const gameProjects = {
    SLOT: {
      title: 'WINTRU Game',
      description: "Explore a universe of thrilling slot games with endless themes and exciting features. From classic fruit machines to modern video slots with immersive graphics and bonus rounds, there's a game for every taste. Spin the reels for a chance to win massive jackpots and enjoy a dynamic gaming experience.",
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,w_600,h_400/v1755676622/raw_gxyxct.png',
      hint: 'slot machine casino'
    },
    LIVE: {
      title: 'WINTRU Live',
      description: "Experience the thrill of a real casino from the comfort of your home. Our live dealer games feature professional croupiers, real-time streaming, and interactive chat. Play classic table games like Blackjack, Roulette, and Baccarat, and feel the authentic casino atmosphere.",
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,w_600,h_400/v1755676082/raw_oqhgvx.png',
      hint: 'live casino dealer'
    },
    SPORT: {
      title: 'WINTRU Sport',
      description: "Bet on your favorite sports with the best odds. We cover a wide range of sports including football, basketball, tennis, and more. With live betting, you can place your bets as the action unfolds. Get in the game and win big with Wintru Sport.",
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,w_600,h_400/v1755676195/raw_y9xec1.png',
      hint: 'stadium soccer'
    },
    OTHER: {
      title: 'WINTRU Other Games',
      description: "Discover a variety of other exciting games. From lottery and keno to fishing games and other unique arcade-style options, there's always something new to try. Explore our collection and find your new favorite game.",
      image: 'https://res.cloudinary.com/ddoewyjwc/image/upload/c_scale,w_600,h_400/v1755676912/raw_nuqrv7.png',
      hint: 'fishing game'
    }
  };

  const currentProject = gameProjects[activeTab as keyof typeof gameProjects];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center container py-8">
        <Carousel className="w-full max-w-4xl">
          <CarouselContent>
            <CarouselItem>
              <Card>
                <CardContent className="flex aspect-video items-center justify-center p-0 relative">
                  <Image src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755681300/raw_zfy6qo.png" alt="Hero Image" fill style={{objectFit: "cover"}} className="rounded-lg" data-ai-hint="business presentation" />
                  <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center text-white p-4">
                    <h1 className="text-4xl md:text-6xl font-bold">Welcome Papua New Guinea</h1>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
            <CarouselItem>
               <Card>
                <CardContent className="flex aspect-video items-center justify-center p-0 relative">
                  <Image src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755681300/raw_zfy6qo.png" alt="Feature Image" fill style={{objectFit: "cover"}} className="rounded-lg" data-ai-hint="corporate office" />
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

        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link href="https://123.889ifun.com/" target="_blank" className="w-full">
            <Button variant="outline" className="h-16 w-full text-lg bg-white/80 backdrop-blur-sm border-primary/50 hover:bg-white">
              <Download className="mr-2" />
              918KAYA Download Now
            </Button>
          </Link>
          <Link href="https://mgh5.megah5.com" target="_blank" className="w-full">
            <Button variant="outline" className="h-16 w-full text-lg bg-white/80 backdrop-blur-sm border-primary/50 hover:bg-white">
              <Download className="mr-2" />
              MEGAH5 Download Now
            </Button>
          </Link>
          <Link href="https://vpower34.com/" target="_blank" className="w-full">
            <Button variant="outline" className="h-16 w-full text-lg bg-white/80 backdrop-blur-sm border-primary/50 hover:bg-white">
              <Download className="mr-2" />
              VPOWER Download Now
            </Button>
          </Link>
          <Link href="https://cr.go888king.com" target="_blank" className="w-full">
            <Button variant="outline" className="h-16 w-full text-lg bg-white/80 backdrop-blur-sm border-primary/50 hover:bg-white">
              <Download className="mr-2" />
              888KING Download Now
            </Button>
          </Link>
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
                    <Image src="https://wintru7.bet/media/255f757f32786c99d58a7.png" alt="Live Stream" fill className="rounded-lg object-contain" data-ai-hint="female streamer game" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 md:p-8 flex flex-col justify-end text-white">
                        <h2 className="text-2xl md:text-4xl font-bold mb-2">Free Credit K88 Bonus</h2>
                        <h3 className="text-xl md:text-3xl font-bold mb-4">Spin & Win</h3>
                        <p className="text-sm md:text-base mb-4">Jackpot Slots</p>
                        <Link href="https://heylink.me/truspin" target="_blank">
                            <Button variant="destructive" size="lg" className="max-w-xs">
                                Register Now
                            </Button>
                        </Link>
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
                    <Image src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755675538/raw_xrxfiu.png" alt="Promotional banner" fill className="rounded-lg object-cover" data-ai-hint="female model finance app" />
                    <div className="absolute inset-0 bg-black/10 p-8 flex flex-col justify-center items-center text-primary-foreground">
                        <div className="text-center text-white">
                            <h2 className="text-5xl md:text-7xl font-bold mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Welcome Bonus 200%</h2>
                             <Link href="https://heylink.me/truspin" target="_blank">
                                <Button variant="destructive" size="sm">
                                    Register Now
                                </Button>
                            </Link>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <p className="text-center text-muted-foreground mt-2">
              A gaming website with a simple and unique interface
            </p>
        </div>

        <div className="w-full max-w-4xl mt-12 text-left">
            <h3 className="text-2xl font-bold mb-3">No Need to Worry About Security and Privacy</h3>
            <p className="mb-4 text-muted-foreground">
                When participating in online entertainment venues, identity security is always the primary concern for customers. Understanding this, Wintru has invested heavily and equipped itself with an advanced security system. All information provided by players to the platform is encrypted and protected by multiple layers. This ensures that personal account information will never be leaked.
            </p>

            <h3 className="text-2xl font-bold mb-3">Quality Games and Transparent Rewards</h3>
            <p className="mb-4 text-muted-foreground">
                Wintru's current game library comes from the world's leading game providers. In addition, before being offered to customers, these games have undergone rigorous review and multiple tests. After a player wins a bet, the bonus is immediately transferred to their account. There will be absolutely no irregular operations that would harm the rights and interests of members.
            </p>

            <h3 className="text-2xl font-bold mb-3">Wintru Mobile App Provides a Smooth Entertainment Experience</h3>
            <p className="text-muted-foreground">
                The platform has not only achieved success on its online website but has also successfully integrated its entertainment application onto mobile devices. These mobile application versions have not only been highly praised by expert teams but have also received a lot of positive feedback from many users. With just a few simple installation steps, players can access and experience it anytime, anywhere. The application is small in size and easy to download, ensuring that players will not experience lag or disconnection during entertainment.
            </p>
        </div>

        <div className="w-full max-w-4xl mt-12">
            <Card>
                <CardContent className="flex flex-col md:flex-row items-center justify-center p-0 relative rounded-lg bg-gray-100 dark:bg-gray-800 py-12">
                   <div className="md:w-1/2 p-8 text-center md:text-left">
                        <h2 className="text-3xl font-bold mb-4">Wintru Anniversary Celebration</h2>
                        <p className="text-muted-foreground mb-6">
                            Join the Wintru anniversary celebration with luxurious gifts and exciting events. Experience top-tier sports betting with Wintru Sports, IM Sports, and FB Sports. Your premier destination for online entertainment.
                        </p>
                         <Link href="https://heylink.me/truspin" target="_blank">
                            <Button variant="destructive" size="lg">
                                Register Now
                            </Button>
                        </Link>
                   </div>
                   <div className="md:w-1/2">
                        <Image src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755675714/raw_fvdwzh.png" alt="Wintru App" width={600} height={400} className="rounded-lg" data-ai-hint="mobile app casino" />
                   </div>
                </CardContent>
            </Card>
        </div>

        <div className="w-full max-w-4xl mt-12 text-left">
            <h3 className="text-2xl font-bold mb-3">Wintru Fast Updates and Transaction Processing</h3>
            <p className="mb-4 text-muted-foreground">
                Fast updates and transaction processing are also one of the reasons why this website is always favored by users. It is said that this entertainment venue not only offers a variety of deposit and withdrawal methods, such as bank transfers, top-up cards, e-wallets, etc. The transaction processing speed on the system has also been optimized to be very fast. It usually only takes a few minutes for players to receive a completion notification.
            </p>

            <h3 className="text-2xl font-bold mb-3">Wintru 24/7 Member Support</h3>
            <p className="text-muted-foreground">
                When experiencing this betting platform, all questions or unexpected situations will be thoroughly resolved. The platform's customer service team operates 24/7, 365 days a year. The brand's team of consultants is composed of young, professional, and enthusiastic personnel. As the company has more than 10 years of experience in this field, all proposed solutions are the most optimal and effective.
            </p>
        </div>
        
        <div className="w-full max-w-4xl mt-12 text-left">
            <h2 className="text-3xl font-bold mb-4">Wintru Game - 2025's Most Eye-Catching High Prize Ratio</h2>
            <p className="mb-4 text-muted-foreground">
                Although this lottery section is a simulation based on traditional gameplay, the prize ratio is much higher. Statistics show that some players have already successfully won, earning millions in prizes.
            </p>
            <p className="mb-4 text-muted-foreground">
                Additionally, the number of lottery games here is very rich, and the content is very diverse. The graphic design of the game rooms is beautiful and innovative. This makes it very interesting for players to participate, making it hard to leave.
            </p>
            <p className="text-muted-foreground">
                Whether you like digital lottery, scratch cards, pyramid lotto, or other types of lottery games, your needs can be met here. Lottery betting is an excellent way to feel the excitement of betting while you wait for the results of sports events.
            </p>
        </div>

        <div className="w-full max-w-4xl mt-12 text-left">
            <div className="flex items-center mb-6">
                <ChevronRight className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold">Wintru Game Projects</h2>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
                {Object.keys(gameProjects).map((tab) => (
                  <Button
                    key={tab}
                    variant={activeTab === tab ? 'default' : 'outline'}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </Button>
                ))}
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/2">
                    <Image
                      src={currentProject.image}
                      alt={currentProject.title}
                      width={600}
                      height={400}
                      className="rounded-lg object-cover"
                      data-ai-hint={currentProject.hint}
                    />
                </div>
                <div className="md:w-1/2">
                    <h3 className="text-4xl font-bold mb-4 text-primary">{currentProject.title}</h3>
                    <p className="text-muted-foreground">
                        {currentProject.description}
                    </p>
                </div>
            </div>
        </div>

        <div className="w-full max-w-4xl mt-12 text-center bg-gray-50 dark:bg-gray-800/20 py-12 rounded-lg">
            <div className="flex justify-center items-center gap-2 mb-6">
                <Gift className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold">Wintru Quality Services</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8">
                <Card className="bg-background/80">
                    <CardContent className="flex flex-col items-center text-center p-6">
                        <MonitorSmartphone className="h-12 w-12 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">Multi-platform Support</h3>
                        <p className="text-muted-foreground">
                            Market-leading technology with a full suite of applications, allowing you to bet anytime, anywhere! 24/7 online customer service provides the most attentive and high-quality support.
                        </p>
                    </CardContent>
                </Card>
                <Card className="bg-background/80">
                    <CardContent className="flex flex-col items-center text-center p-6">
                        <ShieldCheck className="h-12 w-12 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">Encrypted Security Management</h3>
                        <p className="text-muted-foreground">
                            Exclusively developed with 128-bit encryption technology and a strict security management system, ensuring your funds are fully protected, so you can enjoy gaming without worry.
                        </p>
                    </CardContent>
                </Card>
                <Card className="bg-background/80">
                    <CardContent className="flex flex-col items-center text-center p-6">
                        <Wallet className="h-12 w-12 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">Fast Deposit & Withdrawal</h3>
                        <p className="text-muted-foreground">
                            The latest self-developed financial processing system achieves extremely fast deposits, withdrawals, and transfers, providing you with a first-class gaming experience and minimizing network delays.
                        </p>
                    </CardContent>
                </Card>
                <Card className="bg-background/80">
                    <CardContent className="flex flex-col items-center text-center p-6">
                        <Orbit className="h-12 w-12 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">Massive Event Selection</h3>
                        <p className="text-muted-foreground">
                            We offer nearly a thousand exciting sports events daily, plus live dealer games, lotteries, and electronic games, providing a variety of entertainment options for the perfect gaming experience.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>

        <div className="w-full max-w-4xl mt-12 bg-gray-50 dark:bg-gray-800/20 py-12 rounded-lg px-4 md:px-8">
            <div className="flex justify-center items-center gap-2 mb-6">
                <HelpCircle className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold text-center">Wintru - Customer FAQ</h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>1. Is it safe to play at Wintru?</AccordionTrigger>
                <AccordionContent>
                  Yes, Wintru is a legally licensed and regulated online gaming platform. We use advanced encryption technology to protect your personal information and funds, ensuring a safe and fair gaming environment.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>2. Are there age restrictions for playing games at Wintru?</AccordionTrigger>
                <AccordionContent>
                  Yes, you must be at least 18 years old (or the legal age in your jurisdiction) to register and play on our platform. We strictly enforce age verification to prevent underage gaming.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>3. Do I need to enter my real name in my account?</AccordionTrigger>
                <AccordionContent>
                  Yes, for security and regulatory compliance, you are required to use your real name for account registration. This ensures the security of your funds during deposits and withdrawals.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>4. What should I do if I forget my password?</AccordionTrigger>
                <AccordionContent>
                  If you forget your password, you can use the "Forgot Password" feature on the login page. Follow the instructions to reset your password via your registered email or phone number. If you encounter any issues, our 24/7 customer support is available to assist you.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger>5. I have an account and have deposited money, can I get it back?</AccordionTrigger>
                <AccordionContent>
                   You can request a withdrawal at any time. Our system processes withdrawal requests quickly. Please ensure that your account information is accurate and that you have met any applicable bonus wagering requirements.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-6">
                <AccordionTrigger>6. What if my deposit or withdrawal is flagged by risk control?</AccordionTrigger>
                <AccordionContent>
                  Our risk control system is in place to protect your account security. If a transaction is flagged, it may be due to unusual activity. Please contact our 24/7 customer support immediately, and they will help you resolve the issue.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
        </div>

        <div className="w-full max-w-6xl mt-12 bg-gray-50 dark:bg-gray-800/20 py-12 rounded-lg px-4 md:px-8">
            <div className="flex justify-center items-center gap-2 mb-8">
                <Newspaper className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold text-center">Wintru Hot News</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {newsArticles.map((article, index) => (
                    <Card key={index} className="overflow-hidden group">
                        <CardContent className="p-0">
                            <div className="relative aspect-[4/3]">
                                <Image src={article.image} alt={article.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={article.hint} />
                                <div className="absolute top-2 left-2 bg-black/50 text-white p-2 rounded-md text-center leading-none">
                                    <p className="font-bold text-lg">{article.date.day}</p>
                                    <p className="text-xs">{article.date.month}</p>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-lg mb-2 truncate">{article.title}</h3>
                                <p className="text-muted-foreground text-sm">{article.description}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>

        <div className="w-full max-w-4xl mt-12 bg-gray-50 dark:bg-gray-800/20 py-12 rounded-lg px-4 md:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6 text-primary">Conclusion</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-2">
                In summary, Wintru is a comprehensive and versatile online betting platform that offers members a rich and diverse selection of betting options. Whether you are a sports fan, an online gambler, or a lottery enthusiast, you will find games and betting projects to your satisfaction here.
            </p>
            <p className="text-muted-foreground max-w-2xl mx-auto">
                Moreover, through its mobile application, you can participate in betting anytime, anywhere, and easily enjoy the excitement and fun.
            </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
