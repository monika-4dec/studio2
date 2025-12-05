"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

export default function CompliancePage() {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Compliance rules have been updated successfully.",
    });
  };

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-2">
      <h1 className="text-3xl font-semibold">Compliance & Safety</h1>
      <p className="text-muted-foreground">
        Manage rules for gender-based routing, travel time, and other safety
        protocols.
      </p>
      <Separator className="my-4" />

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Safe Routing for Female Employees</CardTitle>
            <CardDescription>
              Enforce rules to ensure safety and compliance for female employees during transit.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-4">
              <div className="flex items-center space-x-4 rounded-md border p-4">
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Enable Gender-Based Routing
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Prioritize routes through well-lit, main roads and avoid
                    isolated areas for cabs with female employees.
                  </p>
                </div>
                <Switch defaultChecked id="safe-routing" />
              </div>
              <div className="flex items-center space-x-4 rounded-md border p-4">
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    First-Pick-Up, Last-Drop
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Ensure female employees are not the first to be picked up or
                    the last to be dropped off when traveling alone with a male
                    driver.
                  </p>
                </div>
                <Switch id="first-last-drop" />
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Travel & Time Policies</CardTitle>
            <CardDescription>
              Set limits on travel duration and define operational hours.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-4">
              <div className="grid gap-2">
                <Label htmlFor="max-travel-time">
                  Maximum Travel Time (minutes)
                </Label>
                <Input
                  id="max-travel-time"
                  defaultValue="90"
                  className="w-full md:w-1/3"
                />
                <p className="text-sm text-muted-foreground">
                  Alert if any employee's route is predicted to exceed this
                  duration.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </div>
    </div>
  );
}
