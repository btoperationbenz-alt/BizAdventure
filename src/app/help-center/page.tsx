import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, AlertTriangle } from 'lucide-react';
import Image from 'next/image';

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

          <Card>
            <CardHeader>
              <CardTitle>How to Deposit at Wintru</CardTitle>
            </CardHeader>
            <CardContent>
                <Image src="https://storage.googleapis.com/stablediffusion-temp/1a58498d-a489-4977-b999-e67f08e404b9.png" alt="Deposit steps" width={1024} height={512} className="rounded-lg border" data-ai-hint="online casino interface" />
                <div className="mt-4 space-y-4 text-muted-foreground">
                    <p>
                        To deposit funds, simply log in to your account and click the prominent green <strong>DEPOSIT</strong> button on the main screen. This will take you to the payment page where you can select your preferred payment method.
                    </p>
                    <p>
                        Please note the following:
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Current Balance:</strong> Your current balance is displayed above the deposit button.</li>
                        <li><strong>Minimum Deposit:</strong> The minimum amount you can deposit is PGK 1.00.</li>
                        <li><strong>Minimum Withdrawal:</strong> The minimum amount for withdrawals is PGK 50.00.</li>
                    </ul>
                </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
