"use client";

import Link from "next/link";
import {
  Bell,
  LayoutDashboard,
  Milestone,
  ShieldCheck,
  UserX,
  Users,
  Waypoints,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import NavLink from "./nav-link";

export default function Sidebar() {
  return (
    <div className="hidden border-r bg-card md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Waypoints className="h-6 w-6 text-primary" />
            <span className="">SmartCommuteAI</span>
          </Link>
          <Button variant="outline" size="icon" className="ml-auto h-8 w-8">
            <Bell className="h-4 w-4" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4 gap-1">
            <NavLink href="/" icon={LayoutDashboard}>
              Dashboard
            </NavLink>
            <NavLink href="/predict-no-shows" icon={UserX}>
              No-Show Prediction
            </NavLink>
            <NavLink href="/dynamic-pooling" icon={Users}>
              Dynamic Pooling
            </NavLink>
            <NavLink href="/route-adjustment" icon={Milestone}>
              Route Adjustment
            </NavLink>
            <NavLink href="/compliance" icon={ShieldCheck}>
              Compliance
              <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                4
              </Badge>
            </NavLink>
          </nav>
        </div>
        <div className="mt-auto p-4">
           {/* Can add a card for user profile or settings quick access */}
        </div>
      </div>
    </div>
  );
}
