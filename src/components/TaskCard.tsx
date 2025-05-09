
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
import { toast } from "sonner";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  dueDate: Date;
  isCompleted: boolean;
  course?: string;
}

interface TaskCardProps {
  task: Task;
  onComplete: (id: string, isCompleted: boolean) => void;
}

export function TaskCard({ task, onComplete }: TaskCardProps) {
  const [isChecked, setIsChecked] = useState(task.isCompleted);
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "priority-tag-high";
      case "medium":
        return "priority-tag-medium";
      case "low":
        return "priority-tag-low";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const handleCheckChange = () => {
    const newState = !isChecked;
    setIsChecked(newState);
    onComplete(task.id, newState);
    
    if (newState) {
      toast.success(`Task "${task.title}" marked as completed!`);
    } else {
      toast.info(`Task "${task.title}" marked as incomplete`);
    }
  };

  const getTimeRemaining = () => {
    const now = new Date();
    if (task.dueDate < now) {
      return <span className="text-red-500">Overdue</span>;
    }
    
    return formatDistanceToNow(task.dueDate, { addSuffix: true });
  };

  return (
    <Card className={`card-hover ${isChecked ? 'opacity-70' : ''}`}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Checkbox 
              checked={isChecked} 
              onCheckedChange={handleCheckChange} 
              id={`task-${task.id}`}
              className="data-[state=checked]:bg-primary"
            />
            <CardTitle className={`${isChecked ? 'line-through text-muted-foreground' : ''}`}>
              {task.title}
            </CardTitle>
          </div>
          <Badge className={getPriorityColor(task.priority)}>
            {task.priority}
          </Badge>
        </div>
        {task.course && (
          <Badge variant="outline" className="text-xs mt-1">
            {task.course}
          </Badge>
        )}
      </CardHeader>
      <CardContent>
        <p className={`text-sm ${isChecked ? 'text-muted-foreground' : ''}`}>{task.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between text-sm text-muted-foreground">
        <div>
          Due {getTimeRemaining()}
        </div>
        <div>
          <Button variant="ghost" size="sm">Details</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
