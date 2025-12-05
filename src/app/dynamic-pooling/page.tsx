"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockEmployees, mockCurrentCabPools, placeholderImages } from "@/lib/data";
import { optimizeCabPooling, OptimizeCabPoolingOutput } from "@/ai/flows/optimize-cab-pooling";
import { Loader2, Users, Wand2, Bell } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const noShowPredictions = {
  E101: 0.1,
  E102: 0.85, // High probability
  E103: 0.2,
  E104: 0.15,
  E105: 0.9, // High probability
  E106: 0.05,
};

const employeeLocations = mockEmployees.reduce((acc, emp) => {
  acc[emp.id] = emp.location;
  return acc;
}, {} as Record<string, { latitude: number; longitude: number }>);

export default function DynamicPoolingPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OptimizeCabPoolingOutput | null>(null);
  const { toast } = useToast();

  const handleOptimization = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await optimizeCabPooling({
        noShowPredictions,
        employeeLocations,
        currentCabPools: mockCurrentCabPools,
        maxCabCapacity: 4,
      });
      setResult(response);
    } catch (error) {
      console.error("Optimization failed:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to run optimization flow.",
      });
    }
    setIsLoading(false);
  };

  const handleNotify = () => {
    toast({
      title: "Vendors Notified",
      description: "Automated alerts for reassignments have been sent.",
    });
  };

  const renderPool = (pool: string[], title: string) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" /> {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {pool.map((employeeId, index) => {
          const employee = mockEmployees.find((e) => e.id === employeeId);
          const noShowProb = noShowPredictions[employeeId as keyof typeof noShowPredictions];
          return (
            <div key={employeeId} className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={placeholderImages[index]} />
                <AvatarFallback>{employee?.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-medium">{employee?.name}</p>
                <p className="text-sm text-muted-foreground">{employee?.id}</p>
              </div>
              <Badge variant={noShowProb > 0.5 ? "destructive" : "secondary"}>
                {(noShowProb * 100).toFixed(0)}% No-Show
              </Badge>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Dynamic Cab Pooling</h1>
          <p className="text-muted-foreground">
            Optimize cab pools in real-time based on no-show predictions.
          </p>
        </div>
        <Button onClick={handleOptimization} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-4 w-4" />
          )}
          Optimize Pools
        </Button>
      </div>

      <Separator className="my-4" />

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Current Pools</h2>
          <div className="grid gap-4">
            {mockCurrentCabPools.map((pool, index) => (
              <div key={`current-pool-${index}`}>{renderPool(pool, `Pool #${index + 1}`)}</div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Optimized Pools</h2>
          {isLoading && (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {result && (
            <div className="grid gap-4">
              {result.optimizedCabPools.map((pool, index) => (
                <div key={`optimized-pool-${index}`}>{renderPool(pool, `Optimized Pool #${index + 1}`)}</div>
              ))}
              <Card className="bg-blue-50 dark:bg-blue-950/50">
                <CardHeader>
                  <CardTitle>Optimization Rationale</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{result.explanation}</p>
                </CardContent>
                <CardFooter>
                  <Button size="sm" onClick={handleNotify}>
                    <Bell className="mr-2 h-4 w-4" />
                    Notify Vendors
                  </Button>
                </CardFooter>
              </Card>
            </div>
          )}
          {!isLoading && !result && (
             <div className="flex flex-col items-center justify-center h-64 rounded-lg border-2 border-dashed border-muted-foreground/30 text-center">
                <p className="text-muted-foreground">Click 'Optimize Pools' to see the AI-powered results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
