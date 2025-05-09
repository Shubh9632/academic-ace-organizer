
import { useState } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DeadlineWidget } from "@/components/DeadlineWidget";
import { TaskCard, Task } from "@/components/TaskCard";
import { sampleTasks, sampleClasses } from "@/lib/data";

const Dashboard = () => {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);

  const handleCompleteTask = (id: string, isCompleted: boolean) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === id ? { ...task, isCompleted } : task
      )
    );
  };

  // Get tasks due soon (not completed, not overdue, ordered by date)
  const tasksDueSoon = tasks
    .filter(task => !task.isCompleted && task.dueDate >= new Date())
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
    .slice(0, 3);

  // Count stats
  const completedTasks = tasks.filter(task => task.isCompleted).length;
  const pendingTasks = tasks.filter(task => !task.isCompleted).length;
  const overdueTasks = tasks.filter(task => !task.isCompleted && task.dueDate < new Date()).length;

  return (
    <div className="min-h-screen flex">
      <AppSidebar />
      <div className="flex-1 p-6">
        <header>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome to your academic task manager
          </p>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending Tasks</CardDescription>
              <CardTitle className="text-3xl">{pendingTasks}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Completed</CardDescription>
              <CardTitle className="text-3xl">{completedTasks}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Overdue</CardDescription>
              <CardTitle className="text-3xl text-red-500">{overdueTasks}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {/* Tasks widget */}
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-xl font-semibold">Tasks Due Soon</h2>
            {tasksDueSoon.length > 0 ? (
              tasksDueSoon.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onComplete={handleCompleteTask}
                />
              ))
            ) : (
              <Card>
                <CardContent className="py-10 text-center text-muted-foreground">
                  <p>No upcoming tasks!</p>
                  <p className="text-sm mt-1">Enjoy your free time or add new tasks.</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Deadlines widget */}
          <div>
            <DeadlineWidget tasks={tasks} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
