
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format, addDays, startOfWeek } from "date-fns";

interface Class {
  id: string;
  name: string;
  startTime: string; // in "HH:MM" format
  endTime: string; // in "HH:MM" format
  day: number; // 0 (Monday) to 6 (Sunday)
  location: string;
  type: "lecture" | "lab" | "tutorial" | "exam";
}

const generateTimeSlots = (): string[] => {
  const slots = [];
  for (let i = 8; i <= 20; i++) {
    slots.push(`${i}:00`);
  }
  return slots;
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

interface TimetableGridProps {
  classes: Class[];
}

export function TimetableGrid({ classes }: TimetableGridProps) {
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const timeSlots = generateTimeSlots();
  
  const getClassForTimeSlot = (day: number, time: string) => {
    const timeHour = parseInt(time.split(':')[0], 10);
    return classes.filter((c) => {
      const startHour = parseInt(c.startTime.split(':')[0], 10);
      const endHour = parseInt(c.endTime.split(':')[0], 10);
      return c.day === day && startHour <= timeHour && timeHour < endHour;
    });
  };

  const getTypeColor = (type: "lecture" | "lab" | "tutorial" | "exam") => {
    switch(type) {
      case "lecture": return "bg-blue-500 text-white";
      case "lab": return "bg-green-600 text-white";
      case "tutorial": return "bg-amber-500 text-white";
      case "exam": return "bg-red-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle>Weekly Timetable</CardTitle>
          <div className="flex gap-2 text-xs">
            <Badge className="bg-blue-500">Lecture</Badge>
            <Badge className="bg-green-600">Lab</Badge>
            <Badge className="bg-amber-500">Tutorial</Badge>
            <Badge className="bg-red-500">Exam</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <div className="grid grid-cols-8 gap-1 min-w-[800px]">
          {/* Time column */}
          <div className="col-span-1">
            <div className="h-10 flex items-end justify-center font-medium text-muted-foreground">
              Time
            </div>
            {timeSlots.map((time, i) => (
              <div 
                key={i} 
                className="h-16 flex items-center justify-center text-sm text-muted-foreground"
              >
                {time}
              </div>
            ))}
          </div>
          
          {/* Days columns */}
          {DAYS.slice(0, 7).map((day, dayIndex) => (
            <div key={day} className="col-span-1">
              <div className="h-10 flex items-end justify-center font-medium">
                {day}
              </div>
              {timeSlots.map((time, i) => {
                const classesInSlot = getClassForTimeSlot(dayIndex, time);
                return (
                  <div 
                    key={i} 
                    className="h-16 border border-dashed border-muted p-1"
                  >
                    {classesInSlot.map((cls) => (
                      <div 
                        key={cls.id}
                        className={`text-xs h-full rounded p-1 ${getTypeColor(cls.type)}`}
                      >
                        <div className="font-medium">{cls.name}</div>
                        <div>{cls.startTime}-{cls.endTime}</div>
                        <div>{cls.location}</div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
