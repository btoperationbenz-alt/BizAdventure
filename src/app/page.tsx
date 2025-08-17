import { Header } from '@/components/header';
import { Leaderboard } from '@/components/leaderboard';
import { Onboarding } from '@/components/onboarding';
import { Rewards } from '@/components/rewards';
import { StrategyAdvisor } from '@/components/strategy-advisor';
import { TaskList } from '@/components/task-list';
import { UserProfile } from '@/components/user-profile';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container py-8">
        <Onboarding />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-8">
            <UserProfile />
            <Leaderboard />
          </div>
          <div className="md:col-span-2 space-y-8">
            <TaskList />
            <StrategyAdvisor />
            <Rewards />
          </div>
        </div>
      </main>
    </div>
  );
}
