
import { useState } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { TaskCard, Task } from "@/components/TaskCard";
import { sampleTasks } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type FilterOption = "all" | "active" | "completed";
type SortOption = "dueDate" | "priority" | "course";

const Tasks = () => {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [filter, setFilter] = useState<FilterOption>("all");
  const [sortBy, setSortBy] = useState<SortOption>("dueDate");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCompleteTask = (id: string, isCompleted: boolean) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === id ? { ...task, isCompleted } : task
      )
    );
  };

  // Filter tasks
  let filteredTasks = [...tasks];

  if (filter === "active") {
    filteredTasks = filteredTasks.filter(task => !task.isCompleted);
  } else if (filter === "completed") {
    filteredTasks = filteredTasks.filter(task => task.isCompleted);
  }

  // Search functionality
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredTasks = filteredTasks.filter(
      task => 
        task.title.toLowerCase().includes(query) || 
        task.description.toLowerCase().includes(query) ||
        (task.course && task.course.toLowerCase().includes(query))
    );
  }

  // Sort tasks
  filteredTasks.sort((a, b) => {
    switch (sortBy) {
      case "priority": {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      case "course": {
        const courseName = (t: Task) => t.course || ""; 
        return courseName(a).localeCompare(courseName(b));
      }
      case "dueDate":
      default:
        return a.dueDate.getTime() - b.dueDate.getTime();
    }
  });

  return (
    <div className="min-h-screen flex">
      <AppSidebar />
      <div className="flex-1 p-6">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Tasks & Deadlines</h1>
            <p className="text-muted-foreground mt-1">
              Manage your assignments, projects, and academic tasks
            </p>
          </div>
          
          <Button onClick={() => setIsDialogOpen(true)}>Add New Task</Button>
        </header>

        <div className="mt-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="flex flex-1 gap-2">
            <Input 
              placeholder="Search tasks..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-xs"
            />
          </div>
          
          <div className="flex gap-2 flex-col sm:flex-row">
            <Select value={filter} onValueChange={(value: FilterOption) => setFilter(value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tasks</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dueDate">Due Date</SelectItem>
                <SelectItem value="priority">Priority</SelectItem>
                <SelectItem value="course">Course</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="mt-6 grid gap-6">
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onComplete={handleCompleteTask} 
              />
            ))
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-medium">No tasks found</h3>
              <p className="text-muted-foreground mt-1">
                {filter === "all" && !searchQuery 
                  ? "Add a new task to get started" 
                  : "Try adjusting your filters or search query"}
              </p>
            </div>
          )}
        </div>

        {/* Task Form Dialog (placeholder) */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Task</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p className="text-center text-muted-foreground">
                Task creation form would go here in a full implementation
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Tasks;
