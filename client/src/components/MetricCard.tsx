import { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  trend?: {
    value: number;
    label: string;
  };
  icon?: ReactNode;
  className?: string;
  loading?: boolean;
}

export function MetricCard({ title, value, trend, icon, className, loading }: MetricCardProps) {
  return (
    <Card className={cn(
      "p-6 relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border/60 bg-card/50 backdrop-blur-sm",
      className
    )}>
      <div className="flex justify-between items-start">
        <div className="space-y-2 relative z-10">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          {loading ? (
            <div className="h-8 w-24 bg-muted animate-pulse rounded" />
          ) : (
            <h3 className="text-3xl font-bold tracking-tight text-foreground font-display">{value}</h3>
          )}
        </div>
        {icon && (
          <div className="p-2 bg-primary/10 rounded-xl text-primary relative z-10">
            {icon}
          </div>
        )}
      </div>
      
      {trend && !loading && (
        <div className="mt-4 flex items-center gap-2 text-sm relative z-10">
          <span className={cn(
            "flex items-center font-medium px-2 py-0.5 rounded-full text-xs",
            trend.value > 0 ? "text-emerald-600 bg-emerald-500/10" : 
            trend.value < 0 ? "text-rose-600 bg-rose-500/10" : 
            "text-gray-600 bg-gray-500/10"
          )}>
            {trend.value > 0 ? <ArrowUpRight className="w-3 h-3 mr-1" /> : 
             trend.value < 0 ? <ArrowDownRight className="w-3 h-3 mr-1" /> : 
             <Minus className="w-3 h-3 mr-1" />}
            {Math.abs(trend.value)}%
          </span>
          <span className="text-muted-foreground">{trend.label}</span>
        </div>
      )}

      {/* Background decoration */}
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-2xl" />
    </Card>
  );
}
