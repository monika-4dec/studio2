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
import { mockHistoricalData } from "@/lib/data";
import { predictEmployeeNoShows, PredictEmployeeNoShowsOutput } from "@/ai/flows/predict-employee-no-shows";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Upload, Wand2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";

export default function PredictNoShowsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [historicalData, setHistoricalData] = useState("");
  const [weather, setWeather] = useState("Clear, 28°C");
  const [shift, setShift] = useState("Morning Shift, 09:00 - 17:00");
  const [result, setResult] = useState<PredictEmployeeNoShowsOutput | null>(null);
  const { toast } = useToast();

  const handleSyncData = () => {
    setHistoricalData(mockHistoricalData);
    toast({
      title: "Data Synced",
      description: "Mock attendance data has been loaded.",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!historicalData || !weather || !shift) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please fill in all fields to run the prediction.",
      });
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const response = await predictEmployeeNoShows({
        historicalAttendanceData: historicalData,
        weatherConditions: weather,
        shiftPatterns: shift,
      });
      setResult(response);
    } catch (error) {
      console.error("Prediction failed:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to run prediction flow.",
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-2">
      <h1 className="text-3xl font-semibold">No-Show Prediction Engine</h1>
      <p className="text-muted-foreground">
        Forecast employee no-shows to optimize transport plans in advance.
      </p>
      <Separator className="my-4" />

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        <Card>
          <form onSubmit={handleSubmit}>
            <CardHeader>
              <CardTitle>Prediction Inputs</CardTitle>
              <CardDescription>
                Provide data to train the prediction model.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="historical-data">Historical Attendance Data (CSV)</Label>
                <Textarea
                  id="historical-data"
                  placeholder="Paste historical data here or sync from system..."
                  className="min-h-[150px] font-mono text-xs"
                  value={historicalData}
                  onChange={(e) => setHistoricalData(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="weather">Weather Conditions</Label>
                    <Input id="weather" value={weather} onChange={e => setWeather(e.target.value)} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="shift">Shift Patterns</Label>
                    <Input id="shift" value={shift} onChange={e => setShift(e.target.value)} />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button type="button" variant="outline" onClick={handleSyncData}>
                <Upload className="mr-2 h-4 w-4" />
                Sync Mock Data
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Predict No-Shows
              </Button>
            </CardFooter>
          </form>
        </Card>
        
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle>Prediction Results</CardTitle>
                <CardDescription>
                AI-generated predictions and recommendations.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
                {isLoading ? (
                    <div className="flex items-center justify-center h-full">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                ) : result ? (
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold mb-2">Predicted No-Shows</h3>
                            <p className="text-sm bg-muted p-4 rounded-lg">{result.predictedNoShows}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2">Optimization Recommendations</h3>
                            <p className="text-sm bg-muted p-4 rounded-lg">{result.optimizationRecommendations}</p>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full rounded-lg border-2 border-dashed border-muted-foreground/30 text-center">
                        <p className="text-muted-foreground">Results will be displayed here after running the prediction.</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
