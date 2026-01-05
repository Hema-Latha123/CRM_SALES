import { useMemo } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Lead } from "@shared/schema";

interface PipelineChartProps {
  leads: Lead[];
  loading?: boolean;
}

const STAGES = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal",
  "Negotiation",
  "Won"
];

const COLORS = [
  "hsl(var(--chart-new))",
  "hsl(var(--chart-contacted))",
  "hsl(var(--chart-qualified))",
  "hsl(var(--chart-proposal))",
  "hsl(var(--chart-negotiation))",
  "hsl(var(--chart-won))"
];

export function PipelineChart({ leads, loading }: PipelineChartProps) {
  const data = useMemo(() => {
    if (!leads) return [];
    
    // Initialize all stages with 0
    const stageMap = STAGES.reduce((acc, stage) => {
      acc[stage] = { name: stage, value: 0, count: 0 };
      return acc;
    }, {} as Record<string, { name: string; value: number; count: number }>);

    // Aggregate data
    leads.forEach(lead => {
      if (stageMap[lead.status]) {
        stageMap[lead.status].value += lead.value;
        stageMap[lead.status].count += 1;
      }
    });

    return Object.values(stageMap);
  }, [leads]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover border border-border p-3 rounded-lg shadow-xl">
          <p className="font-semibold text-popover-foreground mb-1">{label}</p>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Value: <span className="font-medium text-foreground">${payload[0].value.toLocaleString()}</span></p>
            <p>Deals: <span className="font-medium text-foreground">{payload[0].payload.count}</span></p>
          </div>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <Card className="col-span-1 lg:col-span-2 min-h-[400px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </Card>
    );
  }

  return (
    <Card className="col-span-1 lg:col-span-2 border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle>Sales Pipeline</CardTitle>
      </CardHeader>
      <CardContent className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              tickFormatter={(value) => `$${value/1000}k`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--muted)/0.3)' }} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
