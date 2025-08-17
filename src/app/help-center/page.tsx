import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function HelpCenterPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container py-12">
        <div className="w-full max-w-4xl mx-auto">
          <div className="text-center py-8">
            <h1 className="text-3xl font-bold mb-4 border-b pb-4">Wintru充值提款帮助</h1>
            <p className="text-muted-foreground text-left">
              凭借丰富的游戏种类和诱人的奖金比率, Wintru已成为博彩爱好者们的热门目的地。这得益于对这个游乐场持续投资和创新的结果。然而, 仍然有很多人不知道如何以最简单的方式进行存款。接下来的文章将指导您轻松完成存款流程, 帮助您获得最佳的投注体验。
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
