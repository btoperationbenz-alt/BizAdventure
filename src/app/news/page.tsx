import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const mainNews = [
    {
        title: "Wintru Slots Focus - From the National League to the Championship: Wrexham's 'Las Vegas Tradition' Inspires a Triple Jump Miracle",
        description: "Spin the reels on our new Wrexham-themed slot and hit your own jackpot miracle.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "29 Jun",
        hint: "wrexham owners celebrating",
    },
    {
        title: "Wintru Slots In-depth Follow-up: Patrick Vieira to Coach Genoa, Serie A Welcomes a New Legendary Chapter",
        description: "Celebrate Genoa's new chapter with our Serie A Legends slot game.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "28 Jun",
        hint: "genoa soccer team",
    },
    {
        title: "Wintru Slots In-depth Analysis: Sunderland's 5-0 Victory Over Southampton, Tactical Breakdown of an Unbeaten Run",
        description: "Feel the thrill of victory with our Sunderland-themed slots. Big wins await!",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "13 Aug",
        hint: "sunderland soccer match",
    },
    {
        title: "Wintru Slots In-depth Analysis - Arsenal's Forward Crisis: Jesus's Injury Sparks Transfer Market Chain Reaction",
        description: "Stay updated on team news and transfer markets, and find the best odds on Wintru Slots.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "12 Aug",
        hint: "soccer players celebrating goal",
    },
    {
        title: "Wintru Slots Focus: Nottingham Forest defeats Bristol City 2-0 at home, young midfield duo controls the rhythm",
        description: "Experience the thrill of live sports betting with Wintru's dynamic odds and features.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "11 Aug",
        hint: "soccer player blue jersey",
    },
    {
        title: "Wintru Slots Exclusive In-depth Analysis: Manchester Derby Showdown, Manchester United's Glory and Challenge at Home against Manchester City",
        description: "Don't miss the Manchester Derby! Get exclusive insights and special promotions on Wintru Slots.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "10 Aug",
        hint: "manchester derby players",
    },
    {
        title: "Wintru Slots Exclusive In-depth Report on Career Moves and Wolves' Portuguese Strategy: A Full Analysis of Goalkeeper Rui Patrício Joining Wolves",
        description: "Follow player transfers and team strategies with Wintru's in-depth sports coverage.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "09 Aug",
        hint: "goalkeeper action shot",
    },
    {
        title: "Wintru Slots In-depth Analysis of Championship Battle - Callum Lang's 4 Goals Help Portsmouth Comeback Against Coventry",
        description: "From exciting comebacks to amazing goals, find all the action on Wintru Slots.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "14 Aug",
        hint: "soccer player celebrating",
    },
    {
        title: "Wintru Slots Exclusive In-depth Analysis - Crystal Palace's Tactical Revolution: Can De Boer Turn the Tide?",
        description: "Explore the latest tactical shifts and how they impact the odds on Wintru Slots.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "14 Aug",
        hint: "manager holding trophy",
    },
    {
        title: "Wintru Slots In-depth Column - Euro 2024 Kits Panorama: Design Concepts, Cultural Connotations, and Tech Highlights of the 24 Teams",
        description: "Check out the latest news and special event coverage available on Wintru.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "14 Aug",
        hint: "fans cheering stadium",
    },
    {
        title: "Wintru Slots In-depth Interpretation - A Tough Match at the Emirates Stadium! Arsenal's home momentum is strong, can Declan Rice's long shot change the game?",
        description: "Experience the excitement of live betting during pivotal matches with Wintru Slots.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "08 Aug",
        hint: "emirates stadium match",
    },
    {
        title: "Wintru Slots Exclusive Analysis - Arsenal's 3-0 Thrashing of Manchester United: Sanchez and Özil's 'Tactical Masterclass' Victory",
        description: "Relive classic matches and get analysis on upcoming games at Wintru Slots.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "07 Aug",
        hint: "ozil sanchez arsenal",
    },
    {
        title: "Wintru Slots Authoritative Preview: Comprehensive analysis of the three major battles in League Two, a life-and-death derby for Boston United, and a key battle for Wrexham's promotion push.",
        description: "Get comprehensive previews and find the best odds for all major league battles on Wintru Slots.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "04 Aug",
        hint: "wrexham soccer match",
    },
    {
        title: "Wintru Slots Full Coverage: Manchester City's 3-2 Comeback Win Over Fulham, Kovacic Scores Brace, Traore Misses Golden Chance",
        description: "Follow every moment of the action with Wintru Slots's full coverage and live betting.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "03 Aug",
        hint: "fulham soccer match",
    },
    {
        title: "Wintru Slots Exclusive Tactical Analysis - Liverpool Defeats Arsenal to Advance to the League Cup Final! Jota's Double Shines at the Emirates",
        description: "Dive deep into tactical analysis for key cup matches and place your winning bet on Wintru Slots.",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        date: "02 Aug",
        hint: "liverpool arsenal match",
    }
];

const sidebarHotNews = [
    {
        title: "Wintru Slots Focus: Nottingham Forest defeats Bristol City 2-0 at home, young midfield duo controls the rhythm",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        hint: "nottingham forest team",
    },
    {
        title: "Wintru Slots Exclusive In-depth Analysis: Manchester Derby Showdown, Manchester United's Glory and Challenge at Home against Manchester City",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        hint: "manchester derby action",
    },
    {
        title: "Wintru Slots Exclusive In-depth Report on Career Moves and Wolves' Portuguese Strategy: A Full Analysis of Goalkeeper Rui Patrício Joining Wolves",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        hint: "goalkeeper diving save",
    },
    {
        title: "Wintru Slots In-depth Interpretation - A Tough Match at the Emirates Stadium! Arsenal's home momentum is strong, can Declan Rice's long shot change the game?",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        hint: "soccer player powerful shot"
    },
    {
        title: "Wintru Slots Exclusive Analysis - Arsenal's 3-0 Thrashing of Manchester United: Sanchez and Özil's 'Tactical Masterclass' Victory",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        hint: "arsenal vs manchester united",
    },
    {
        title: "Wintru Slots In-depth Analysis of Championship Battle - Callum Lang's 4 Goals Help Portsmouth Comeback Against Coventry",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        hint: "soccer player red jersey",
    },
    {
        title: "Wintru Slots Exclusive In-depth Analysis - Crystal Palace's Tactical Revolution: Can De Boer Turn the Tide?",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        hint: "manager with trophy",
    },
    {
        title: "Wintru Slots In-depth Column - Euro 2024 Kits Panorama",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        hint: "soccer jerseys displayed",
    },
    {
        title: "Wintru Slots Exclusive In-depth Analysis: Sunderland",
        image: "https://res.cloudinary.com/ddoewyjwc/image/upload/v1755680841/raw_nqf8k1.png",
        hint: "sunderland stadium",
    },
];

export default function NewsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Main Content */}
          <div className="md:col-span-3 space-y-6">
            <h1 className="text-3xl font-bold border-b pb-4">Wintru News</h1>
            {mainNews.map((article, index) => (
              <Card key={index} className="flex flex-col md:flex-row items-center">
                <div className="relative p-4">
                    <Image src={article.image} alt={article.title} width={150} height={100} className="rounded-md" data-ai-hint={article.hint} />
                    <div className="absolute top-0 left-0 bg-black/50 text-white text-xs p-1 m-4 rounded-md text-center leading-none">
                        <p className="font-bold">{article.date.split(' ')[0]}</p>
                        <p>{article.date.split(' ')[1]}</p>
                    </div>
                </div>
                <CardContent className="p-4 flex-1">
                  <h2 className="text-xl font-bold mb-2 hover:text-primary transition-colors">
                    <Link href="#">{article.title}</Link>
                  </h2>
                  <p className="text-muted-foreground">{article.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="md:col-span-1 space-y-8">
            <Card>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-4">Wintru Game Projects</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between items-center hover:text-primary cursor-pointer">
                    <span>Wintru</span> <ChevronRight className="h-4 w-4" />
                  </li>
                  <li className="hover:text-primary cursor-pointer"><Link href="/help-center">Deposit & Withdrawal Help</Link></li>
                  <li className="hover:text-primary cursor-pointer"><Link href="/careers">Wintru Careers</Link></li>
                  <li className="hover:text-primary cursor-pointer"><Link href="#">Wintru Information</Link></li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-4">Wintru Hot News</h3>
                <div className="space-y-4">
                  {sidebarHotNews.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <Image src={item.image} alt={item.title} width={80} height={60} className="rounded-md" data-ai-hint={item.hint} />
                      <p className="text-sm font-medium hover:text-primary transition-colors">
                        <Link href="#">{item.title}</Link>
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
