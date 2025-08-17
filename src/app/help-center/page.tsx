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

          <Card>
            <CardHeader>
              <CardTitle>How to Withdraw Money at Wintru</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                After winning a bet at Wintru, everyone surely wants to quickly withdraw their winnings. The withdrawal process at Wintru is very simple and fast. Just follow the steps below:
              </p>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold flex items-center"><CheckCircle className="w-6 h-6 mr-2 text-green-500" />Step 1: Log in and select "Withdraw"</h3>
                <p className="text-muted-foreground pl-8">
                  First, you need to log in to your Wintru account. Then, on the homepage, click on the "Withdrawal" option to start the transaction.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-semibold flex items-center"><CheckCircle className="w-6 h-6 mr-2 text-green-500" />Step 2: Enter the withdrawal amount</h3>
                <p className="text-muted-foreground pl-8">
                  The system will display a form where you need to enter the amount you wish to withdraw. Make sure the amount is valid and within the allowed withdrawal limits.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-semibold flex items-center"><CheckCircle className="w-6 h-6 mr-2 text-green-500" />Step 3: Confirm the transaction</h3>
                <p className="text-muted-foreground pl-8">
                  After filling in all the required information, carefully review it one more time to ensure accuracy. Finally, click the "Confirm" button to complete the process. The system will process your request, and the money will be transferred to your bank account within a few minutes.
                </p>
              </div>

              <div className="p-4 bg-accent/50 rounded-lg mt-8">
                 <h3 className="text-2xl font-semibold flex items-center mb-4"><AlertTriangle className="w-6 h-6 mr-2 text-destructive" />Important Notes for Withdrawals</h3>
                 <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>The withdrawal amount must be equal to or greater than the minimum limit set by Wintru.</li>
                    <li>Ensure your bank account information is accurate and matches your registered name.</li>
                    <li>You must complete the required betting turnover if you have received any promotions.</li>
                    <li>If you encounter any issues, contact our 24/7 customer support for assistance.</li>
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
