
'use client';

import { BarChart, CartesianGrid, XAxis, YAxis, Line, LineChart, Tooltip, Bar } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { useEffect, useState } from 'react';

const chartConfig = {
    sales: {
      label: 'Sales',
      color: 'hsl(var(--primary))',
    },
    visitors: {
        label: 'Visitors',
        color: 'hsl(var(--accent))',
    }
  };

export default function AnalyticsCharts() {
  const [salesData, setSalesData] = useState<any[]>([]);
  const [visitorData, setVisitorData] = useState<any[]>([]);

  useEffect(() => {
    setSalesData([
      { month: 'Jan', sales: Math.floor(Math.random() * 5000) + 1000 },
      { month: 'Feb', sales: Math.floor(Math.random() * 5000) + 1000 },
      { month: 'Mar', sales: Math.floor(Math.random() * 5000) + 1000 },
      { month: 'Apr', sales: Math.floor(Math.random() * 5000) + 1000 },
      { month: 'May', sales: Math.floor(Math.random() * 5000) + 1000 },
      { month: 'Jun', sales: Math.floor(Math.random() * 5000) + 1000 },
    ]);
    setVisitorData([
        { day: 'Mon', visitors: Math.floor(Math.random() * 1000) + 200 },
        { day: 'Tue', visitors: Math.floor(Math.random() * 1000) + 200 },
        { day: 'Wed', visitors: Math.floor(Math.random() * 1000) + 200 },
        { day: 'Thu', visitors: Math.floor(Math.random() * 1000) + 200 },
        { day: 'Fri', visitors: Math.floor(Math.random() * 1000) + 200 },
        { day: 'Sat', visitors: Math.floor(Math.random() * 1000) + 200 },
        { day: 'Sun', visitors: Math.floor(Math.random() * 1000) + 200 },
      ]);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="glassmorphism">
        <CardHeader>
          <CardTitle className='font-headline text-glow-primary'>Monthly Sales</CardTitle>
          <CardDescription>Mock sales data for the last 6 months.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart data={salesData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="hsl(var(--foreground))" />
              <YAxis tickLine={false} axisLine={false} stroke="hsl(var(--foreground))" />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
                wrapperStyle={{ outline: 'none' }}
                contentStyle={{
                    backgroundColor: 'hsl(var(--background) / 0.9)',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                }}
              />
              <Bar dataKey="sales" fill="hsl(var(--primary))" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="glassmorphism">
        <CardHeader>
          <CardTitle className='font-headline text-glow-accent'>Weekly Visitors</CardTitle>
          <CardDescription>Mock visitor data for the last week.</CardDescription>
        </CardHeader>
        <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <LineChart data={visitorData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} stroke="hsl(var(--foreground))" />
              <YAxis tickLine={false} axisLine={false} stroke="hsl(var(--foreground))" />
              <Tooltip 
                cursor={{ stroke: 'hsl(var(--accent))', strokeWidth: 1, strokeDasharray: '3 3' }}
                content={<ChartTooltipContent />} 
                wrapperStyle={{ outline: 'none' }}
                contentStyle={{
                    backgroundColor: 'hsl(var(--background) / 0.9)',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                }}
              />
              <Line type="monotone" dataKey="visitors" stroke="hsl(var(--accent))" strokeWidth={2} dot={{ fill: 'hsl(var(--accent))', r: 4 }} activeDot={{ r: 8, style: { stroke: 'hsl(var(--accent))' } }} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
