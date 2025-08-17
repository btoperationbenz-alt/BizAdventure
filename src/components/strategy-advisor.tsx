"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  getStrategyAdvice,
  type StrategyAdviceInput,
} from "@/ai/flows/strategy-advisor";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Lightbulb, Sparkles, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  gameProgress: z.string().min(10, "Please describe your progress in at least 10 characters.").max(500),
  playerGoals: z.string().min(10, "Please describe your goals in at least 10 characters.").max(500),
});

export function StrategyAdvisor() {
  const [advice, setAdvice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      gameProgress: "",
      playerGoals: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAdvice(null);
    try {
      const input: StrategyAdviceInput = {
        gameProgress: values.gameProgress,
        playerGoals: values.playerGoals,
      };
      const result = await getStrategyAdvice(input);
      setAdvice(result.advice);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem getting your advice. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-primary" />
          AI Strategy Advisor
        </CardTitle>
        <CardDescription>
          Get AI-powered business strategy tips based on your current progress and goals.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="gameProgress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Game Progress</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'Just launched my MVP, have 100 users, and $5,000 in monthly revenue.'"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="playerGoals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Goals</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'Short-term: Reach 1,000 users. Long-term: Become the market leader.'"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get Advice
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {advice && !isLoading && (
        <CardContent>
          <Alert>
             <Sparkles className="h-4 w-4" />
            <AlertTitle>Strategic Recommendation</AlertTitle>
            <AlertDescription className="prose prose-sm dark:prose-invert">
              {advice}
            </AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  );
}
