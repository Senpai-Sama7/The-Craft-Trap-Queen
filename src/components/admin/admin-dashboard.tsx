'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EnhancedProductManager from "./enhanced-product-manager";
import EnhancedAnalyticsCharts from "./enhanced-analytics-charts";
import { Button } from "../ui/button";
import { LogOut } from "lucide-react";
import Logo from "../ui/logo";

type AdminDashboardProps = {
  onLogout: () => void;
};

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
            <Logo />
            <p className="text-muted-foreground">System Control Panel</p>
        </div>
        <Button variant="outline" onClick={onLogout} className="flex gap-2">
          <LogOut size={16} />
          Logout
        </Button>
      </div>

      <Tabs defaultValue="analytics" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto glassmorphism">
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="products">Product Management</TabsTrigger>
        </TabsList>
        <TabsContent value="analytics" className="mt-8">
            <EnhancedAnalyticsCharts />
        </TabsContent>
        <TabsContent value="products" className="mt-8">
            <EnhancedProductManager />
        </TabsContent>
      </Tabs>
    </div>
  );
}
