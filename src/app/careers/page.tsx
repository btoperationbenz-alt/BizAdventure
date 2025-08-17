import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

export default function CareersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container py-12">
        <div className="w-full max-w-4xl mx-auto space-y-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-2">Wintru Careers</h1>
                <p className="text-lg text-muted-foreground">Join our team and build the future of entertainment.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Wintru Corporate Culture</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                    <p>
                        Wintru's corporate culture is people-oriented, viewing employees as the company's most valuable asset. We offer compensation and benefits that far exceed the industry average, along with immense opportunities for growth. We provide the highest base salaries and commissions in the sector, coupled with a profit-sharing plan that gives our top performers the chance to share in the company's success. Many of our employees have achieved their financial goals in a remarkably short time.
                    </p>
                    <p>
                        Due to the company's rapid growth, we prioritize internal promotions. Many employees advance from specialists to department heads and directors within just one or two years, achieving significant leaps in both income and position. The company's care for its employees is ever-present; we do our utmost to make our staff feel valued through comprehensive support in accommodation, dining, vacation benefits, and medical assistance.
                    </p>
                </CardContent>
            </Card>
            <div className="text-center mt-12">
                <Image src="https://placehold.co/800x400.png" alt="Wintru Team" width={800} height={400} className="rounded-lg border" data-ai-hint="corporate team meeting" />
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
