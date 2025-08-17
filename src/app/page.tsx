import { Header } from '@/components/header';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container py-8">
        <div className="relative w-full rounded-lg overflow-hidden">
          <Image
            src="https://placehold.co/1200x400.png"
            width={1200}
            height={400}
            alt="Hero Image"
            className="object-cover w-full"
            data-ai-hint="casino promotion"
          />
        </div>
      </main>
    </div>
  );
}
