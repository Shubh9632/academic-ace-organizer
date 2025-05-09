
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Task } from "./TaskCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format, isSameDay } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface CalendarViewProps {
  tasks: Task[];
}

export function CalendarView({ tasks }: CalendarViewProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const tasksOnDate = selectedDate 
    ? tasks.filter(task => isSameDay(task.dueDate, selectedDate))
    : [];

  // Function to get dates that have tasks
  const getTaskDates = () => {
    const dates: Record<string, { count: number }> = {};
    
    tasks.forEach(task => {
      const dateKey = format(task.dueDate, "yyyy-MM-dd");
      
      if (!dates[dateKey]) {
        dates[dateKey] = { count: 0 };
      }
      
      dates[dateKey].count += 1;
    });
    
    return dates;
  };

  // Count tasks by date
  const taskDates = getTaskDates();

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Academic Calendar</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md border"
            components={{
              DayContent: (props) => {
                const dateKey = format(props.date, "yyyy-MM-dd");
                const hasTask = taskDates[dateKey];
                
                return (
                  <div className="relative flex items-center justify-center">
                    <div>{props.date.getDate()}</div>
                    {hasTask && (
                      <Badge 
                        variant="secondary" 
                        className="absolute -bottom-1 text-[10px] px-1 py-0 min-w-[16px] h-4"
                      >
                        {taskDates[dateKey].count}
                      </Badge>
                    )}
                  </div>
                );
              },
            }}
          />
        </CardContent>
      </Card>

      {selectedDate && tasksOnDate.length > 0 && (
        <Card className="mt-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">
              {format(selectedDate, "MMMM d, yyyy")} · {tasksOnDate.length} task(s)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {tasksOnDate.map((task) => (
                <li 
                  key={task.id}
                  className="flex items-center justify-between p-2 rounded hover:bg-secondary cursor-pointer"
                  onClick={() => setIsDialogOpen(true)}
                >
                  <div className="flex items-center gap-2">
                    <div 
                      className={`w-3 h-3 rounded-full ${
                        task.priority === "high" 
                          ? "bg-priority-high" 
                          : task.priority === "medium" 
                            ? "bg-priority-medium" 
                            : "bg-priority-low"
                      }`}
                    />
                    <span className={`${task.isCompleted ? "line-through text-muted-foreground" : ""}`}>
                      {task.title}
                    </span>
                  </div>
                  <Badge variant="outline">
                    {format(task.dueDate, "h:mm a")}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {selectedDate && tasksOnDate.length === 0 && (
        <Card className="mt-4">
          <CardContent className="text-center py-8 text-muted-foreground">
            <p>No tasks or deadlines for {format(selectedDate, "MMMM d, yyyy")}</p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => setIsDialogOpen(true)}
            >
              Add Task
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Task Detail Dialog (placeholder) */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Task Details</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-center text-muted-foreground">
              Task detail form would go here in a full implementation
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
