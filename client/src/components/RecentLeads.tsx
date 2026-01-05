import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Lead } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface RecentLeadsProps {
  leads: Lead[];
  loading?: boolean;
}

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "New": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
    case "Contacted": return "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300";
    case "Qualified": return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
    case "Proposal": return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300";
    case "Negotiation": return "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300";
    case "Won": return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300";
    default: return "bg-gray-100 text-gray-700";
  }
};

export function RecentLeads({ leads, loading }: RecentLeadsProps) {
  if (loading) {
    return <Card className="h-full min-h-[400px] animate-pulse bg-muted/20" />;
  }

  // Sort by last contact descending
  const sortedLeads = [...leads].sort((a, b) => {
    const dateA = a.lastContact ? new Date(a.lastContact).getTime() : 0;
    const dateB = b.lastContact ? new Date(b.lastContact).getTime() : 0;
    return dateB - dateA;
  }).slice(0, 5);

  return (
    <Card className="h-full border-border/60 shadow-sm flex flex-col">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>Recent Leads</span>
          <button className="text-sm font-medium text-primary hover:underline">View All</button>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto">
        <div className="space-y-6">
          {sortedLeads.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">No recent leads found</div>
          ) : (
            sortedLeads.map((lead) => (
              <div key={lead.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10 border border-border/50">
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">
                      {getInitials(lead.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold leading-none text-foreground group-hover:text-primary transition-colors">
                      {lead.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {lead.company} • {lead.email}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge variant="secondary" className={`font-normal ${getStatusColor(lead.status)}`}>
                    {lead.status}
                  </Badge>
                  <span className="text-xs font-medium text-foreground">
                    ${lead.value.toLocaleString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
