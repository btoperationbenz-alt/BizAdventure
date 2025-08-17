import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, AlertTriangle } from 'lucide-react';

export default function HelpCenterPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container py-12">
        <div className="w-full max-w-4xl mx-auto">
          <div className="text-center py-8">
            <h1 className="text-4xl font-bold mb-4 border-b pb-4">Wintru Help Center</h1>
          </div>

          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Wintru Deposit Help</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                With a rich variety of games and attractive bonus ratios, Wintru has become a popular destination for betting enthusiasts. This is the result of continuous investment and innovation in this playground. However, there are still many people who do not know how to make a deposit in the simplest way. The following article will guide you through the deposit process easily, helping you get the best betting experience.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
