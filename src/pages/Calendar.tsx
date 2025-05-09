
import { AppSidebar } from "@/components/AppSidebar";
import { CalendarView } from "@/components/CalendarView";
import { sampleTasks } from "@/lib/data";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Task } from "@/components/TaskCard";

const Calendar = () => {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      <AppSidebar />
      <div className="flex-1 p-6">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Calendar</h1>
            <p className="text-muted-foreground mt-1">
              View your deadlines, exams, and schedule
            </p>
          </div>
          
          <Button onClick={() => setIsDialogOpen(true)}>Add Event</Button>
        </header>

        <div className="mt-6">
          <div className="max-w-lg mx-auto">
            <CalendarView tasks={tasks} />
          </div>
        </div>

        {/* Add Event Dialog (placeholder) */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Event</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p className="text-center text-muted-foreground">
                Event creation form would go here in a full implementation
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Calendar;
