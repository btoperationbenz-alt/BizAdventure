"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Briefcase, Target, Users, Lightbulb } from "lucide-react";

const ONBOARDING_KEY = "bizadventure_onboarding_complete";

const steps = [
  {
    icon: <Briefcase className="h-12 w-12 text-primary" />,
    title: "Welcome to BizAdventure!",
    description: "Your journey to build a business empire starts now. Let's walk through the basics.",
    image: "https://placehold.co/400x300.png",
    hint: "business meeting"
  },
  {
    icon: <Target className="h-12 w-12 text-primary" />,
    title: "Complete Your Tasks",
    description: "Your 'Next Moves' list contains tasks to guide your growth. Completing them is key to success.",
    image: "https://placehold.co/400x300.png",
    hint: "checklist success"
  },
  {
    icon: <Users className="h-12 w-12 text-primary" />,
    title: "Climb the Leaderboard",
    description: "Compete with other entrepreneurs. See how you rank and strive to be number one.",
    image: "https://placehold.co/400x300.png",
    hint: "trophy celebration"
  },
  {
    icon: <Lightbulb className="h-12 w-12 text-primary" />,
    title: "Use the AI Advisor",
    description: "Feeling stuck? Use our AI Strategy Advisor to get personalized tips for your business.",
    image: "https://placehold.co/400x300.png",
    hint: "AI robot"
  },
];

export function Onboarding() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onboardingComplete = localStorage.getItem(ONBOARDING_KEY);
    if (!onboardingComplete) {
      setIsOpen(true);
    }
  }, []);

  const handleComplete = () => {
    localStorage.setItem(ONBOARDING_KEY, "true");
    setIsOpen(false);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[525px]">
        <Carousel className="w-full">
          <CarouselContent>
            {steps.map((step, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                    <DialogHeader className="items-center text-center">
                      <div className="mb-4">{step.icon}</div>
                      <DialogTitle className="text-2xl">{step.title}</DialogTitle>
                      <DialogDescription>{step.description}</DialogDescription>
                    </DialogHeader>
                    <div className="my-6 flex justify-center">
                        <Image
                          src={step.image}
                          width={400}
                          height={300}
                          alt={step.title}
                          className="rounded-lg object-cover"
                          data-ai-hint={step.hint}
                        />
                    </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden sm:block">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>
        <DialogFooter>
          <Button onClick={handleComplete} className="w-full">
            Let's Get Started
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
