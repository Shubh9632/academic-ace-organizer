
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Task } from "./TaskCard";
import { Badge } from "@/components/ui/badge";
import { format, isToday, isThisWeek, isBefore } from "date-fns";

interface DeadlineWidgetProps {
  tasks: Task[];
}

export function DeadlineWidget({ tasks }: DeadlineWidgetProps) {
  // Sort tasks by due date
  const sortedTasks = [...tasks].sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime());
  
  // Filter for only incomplete tasks
  const incompleteTasks = sortedTasks.filter(task => !task.isCompleted);
  
  // Group tasks
  const overdueTasks = incompleteTasks.filter(task => isBefore(task.dueDate, new Date()) && !task.isCompleted);
  const todayTasks = incompleteTasks.filter(task => isToday(task.dueDate) && !isBefore(task.dueDate, new Date()));
  const thisWeekTasks = incompleteTasks.filter(task => isThisWeek(task.dueDate) && !isToday(task.dueDate) && !isBefore(task.dueDate, new Date()));
  
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Upcoming Deadlines</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {overdueTasks.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-semibold text-red-500 flex items-center gap-2">
              Overdue
              <Badge variant="destructive">{overdueTasks.length}</Badge>
            </h3>
            <ul className="space-y-1">
              {overdueTasks.map(task => (
                <li key={task.id} className="flex justify-between p-2 rounded bg-red-50 dark:bg-red-900/20">
                  <span className="font-medium">{task.title}</span>
                  <Badge variant="outline" className="text-red-500">
                    {format(task.dueDate, "MMM d")}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        )}

        {todayTasks.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-semibold text-amber-500 flex items-center gap-2">
              Due Today
              <Badge className="bg-amber-500">{todayTasks.length}</Badge>
            </h3>
            <ul className="space-y-1">
              {todayTasks.map(task => (
                <li key={task.id} className="flex justify-between p-2 rounded bg-amber-50 dark:bg-amber-900/20">
                  <span className="font-medium">{task.title}</span>
                  <Badge variant="outline" className="text-amber-500">
                    {format(task.dueDate, "h:mm a")}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        )}

        {thisWeekTasks.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-semibold text-blue-500 flex items-center gap-2">
              This Week
              <Badge className="bg-blue-500">{thisWeekTasks.length}</Badge>
            </h3>
            <ul className="space-y-1">
              {thisWeekTasks.slice(0, 4).map(task => (
                <li key={task.id} className="flex justify-between p-2 rounded bg-blue-50 dark:bg-blue-900/20">
                  <span className="font-medium">{task.title}</span>
                  <Badge variant="outline" className="text-blue-500">
                    {format(task.dueDate, "E, MMM d")}
                  </Badge>
                </li>
              ))}
              {thisWeekTasks.length > 4 && (
                <li className="text-center text-muted-foreground text-sm">
                  +{thisWeekTasks.length - 4} more
                </li>
              )}
            </ul>
          </div>
        )}

        {overdueTasks.length === 0 && todayTasks.length === 0 && thisWeekTasks.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No upcoming deadlines!</p>
            <p className="text-sm mt-1">Enjoy your free time.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
