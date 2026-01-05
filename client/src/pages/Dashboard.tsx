import { useLeads } from "@/hooks/use-leads";
import { useTasks } from "@/hooks/use-tasks";
import { MetricCard } from "@/components/MetricCard";
import { PipelineChart } from "@/components/PipelineChart";
import { RecentLeads } from "@/components/RecentLeads";
import { TasksList } from "@/components/TasksList";
import { LeadDialog } from "@/components/LeadDialog";
import { TaskDialog } from "@/components/TaskDialog";
import { Users, DollarSign, TrendingUp, Briefcase } from "lucide-react";

export default function Dashboard() {
  const { data: leads, isLoading: leadsLoading } = useLeads();
  const { data: tasks, isLoading: tasksLoading } = useTasks();

  // Calculate metrics
  const totalLeads = leads?.length || 0;
  const totalRevenue = leads?.reduce((sum, lead) => sum + lead.value, 0) || 0;
  const activeDeals = leads?.filter(l => l.status !== "Won" && l.status !== "Lost").length || 0;
  const wonDeals = leads?.filter(l => l.status === "Won").length || 0;
  const conversionRate = totalLeads > 0 ? (wonDeals / totalLeads) * 100 : 0;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your sales pipeline and tasks.</p>
        </div>
        <div className="flex items-center gap-2">
          <TaskDialog />
          <LeadDialog />
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Leads" 
          value={totalLeads.toString()} 
          trend={{ value: 12.5, label: "vs last month" }}
          icon={<Users className="w-5 h-5" />}
          loading={leadsLoading}
        />
        <MetricCard 
          title="Conversion Rate" 
          value={`${conversionRate.toFixed(1)}%`}
          trend={{ value: 3.2, label: "vs last month" }}
          icon={<TrendingUp className="w-5 h-5" />}
          loading={leadsLoading}
        />
        <MetricCard 
          title="Revenue" 
          value={`$${totalRevenue.toLocaleString()}`}
          trend={{ value: 8.1, label: "vs last month" }}
          icon={<DollarSign className="w-5 h-5" />}
          loading={leadsLoading}
        />
        <MetricCard 
          title="Active Deals" 
          value={activeDeals.toString()}
          trend={{ value: -2.4, label: "vs last month" }}
          icon={<Briefcase className="w-5 h-5" />}
          loading={leadsLoading}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline Chart */}
        <PipelineChart leads={leads || []} loading={leadsLoading} />
        
        {/* Recent Leads */}
        <div className="col-span-1 h-full">
          <RecentLeads leads={leads || []} loading={leadsLoading} />
        </div>
      </div>

      {/* Tasks Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
         <div className="md:col-span-3">
           <TasksList tasks={tasks || []} loading={tasksLoading} />
         </div>
      </div>
    </div>
  );
}
