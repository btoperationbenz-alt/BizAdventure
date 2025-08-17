import { Header } from '@/components/header';
import { Onboarding } from '@/components/onboarding';
import { TaskList } from '@/components/task-list';
import { Leaderboard } from '@/components/leaderboard';
import { Rewards } from '@/components/rewards';
import { StrategyAdvisor } from '@/components/strategy-advisor';
import { UserProfile } from '@/components/user-profile';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container py-8 grid gap-8 grid-cols-1 lg:grid-cols-3 items-start">
        <div className="lg:col-span-2 space-y-8">
          <TaskList />
          <StrategyAdvisor />
        </div>
        <div className="space-y-8">
          <UserProfile />
          <Leaderboard />
          <Rewards />
        </div>
      </main>
      <Onboarding />
    </div>
  );
}
