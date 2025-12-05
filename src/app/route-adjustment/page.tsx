"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Wand2, ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { adjustRoutesRealTime, AdjustRoutesRealTimeOutput } from "@/ai/flows/adjust-routes-real-time";

export default function RouteAdjustmentPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AdjustRoutesRealTimeOutput | null>(null);
  const { toast } = useToast();

  const [trafficConditions, setTrafficConditions] = useState("Heavy congestion on NH-48 due to an accident near the city center. Moderate traffic on arterial roads.");
  const [employeeLocations, setEmployeeLocations] = useState("E101: Sector 45; E103: Sector 22; E104: Udyog Vihar Phase 4");
  const [noShowPredictions, setNoShowPredictions] = useState("High probability of no-show for E102 (Sector 56). Low probability for others.");
  const [currentRoute, setCurrentRoute] = useState("Start -> Pickup E101 (Sector 45) -> Pickup E102 (Sector 56) -> Pickup E103 (Sector 22) -> Pickup E104 (Udyog Vihar) -> Destination");
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);
    try {
      const response = await adjustRoutesRealTime({
        trafficConditions,
        employeeLocations,
        noShowPredictions,
        currentRoute,
      });
      setResult(response);
    } catch (error) {
      console.error("Adjustment failed:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to run route adjustment flow.",
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-2">
      <h1 className="text-3xl font-semibold">Real-Time Route Adjustment</h1>
      <p className="text-muted-foreground">
        Dynamically optimize routes based on traffic, location, and no-shows.
      </p>
      <Separator className="my-4" />

      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Route Scenario</CardTitle>
            <CardDescription>
              Input the real-time conditions for route optimization.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="traffic">Traffic Conditions</Label>
              <Textarea id="traffic" value={trafficConditions} onChange={e => setTrafficConditions(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="locations">Employee Locations</Label>
              <Textarea id="locations" value={employeeLocations} onChange={e => setEmployeeLocations(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="no-shows">No-Show Predictions</Label>
              <Textarea id="no-shows" value={noShowPredictions} onChange={e => setNoShowPredictions(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="current-route">Current Route Plan</Label>
              <Textarea id="current-route" value={currentRoute} onChange={e => setCurrentRoute(e.target.value)} />
            </div>
            <div className="flex items-center space-x-2">
                <Switch id="compliance-mode" />
                <Label htmlFor="compliance-mode">Enforce Female Employee Safety Compliance</Label>
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Adjust Route
            </Button>
          </CardFooter>
        </form>
      </Card>
      
      {isLoading && (
        <div className="flex items-center justify-center h-48">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {result && (
        <div className="mt-6">
            <h2 className="text-2xl font-semibold mb-4">Optimization Result</h2>
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Route Comparison</CardTitle>
                    </CardHeader>
                    <CardContent className="font-mono text-sm space-y-4">
                        <div>
                            <p className="text-muted-foreground mb-1">Current Route:</p>
                            <p className="line-through">{currentRoute}</p>
                        </div>
                        <div className="flex justify-center items-center my-2">
                            <ArrowRight className="h-6 w-6 text-primary"/>
                        </div>
                        <div>
                            <p className="text-primary font-semibold mb-1">Optimized Route:</p>
                            <p className="text-green-600 dark:text-green-400">{result.adjustedRoute}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Reasoning</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{result.reasoning}</p>
                    </CardContent>
                </Card>
            </div>
        </div>
      )}
    </div>
  );
}
