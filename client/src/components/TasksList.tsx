import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Task } from "@shared/schema";
import { cn } from "@/lib/utils";
import { Clock, CheckCircle2 } from "lucide-react";
import { useUpdateTask } from "@/hooks/use-tasks";

interface TasksListProps {
  tasks: Task[];
  loading?: boolean;
}

export function TasksList({ tasks, loading }: TasksListProps) {
  const { mutate: updateTask } = useUpdateTask();

  if (loading) {
    return <Card className="h-full min-h-[400px] animate-pulse bg-muted/20" />;
  }

  const handleToggle = (id: number, current: boolean | null) => {
    updateTask({ id, completed: !current });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high": return "text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400";
      case "medium": return "text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400";
      case "low": return "text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <Card className="h-full border-border/60 shadow-sm flex flex-col">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>Today's Tasks</span>
          <Badge variant="outline" className="font-normal">
            {tasks.filter(t => !t.completed).length} Pending
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto pr-2">
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
              <CheckCircle2 className="w-12 h-12 mb-2 opacity-20" />
              <p>No tasks scheduled</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div 
                key={task.id} 
                className={cn(
                  "flex items-start space-x-4 p-3 rounded-xl transition-all hover:bg-muted/40 group border border-transparent hover:border-border/40",
                  task.completed && "opacity-60 bg-muted/20"
                )}
              >
                <Checkbox 
                  id={`task-${task.id}`} 
                  checked={!!task.completed}
                  onCheckedChange={() => handleToggle(task.id, task.completed)}
                  className="mt-1"
                />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <label 
                      htmlFor={`task-${task.id}`}
                      className={cn(
                        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer",
                        task.completed && "line-through text-muted-foreground"
                      )}
                    >
                      {task.title}
                    </label>
                    <Badge variant="secondary" className={cn("text-[10px] h-5 px-1.5", getPriorityColor(task.priority))}>
                      {task.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{task.assignee}</span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {task.dueTime}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
