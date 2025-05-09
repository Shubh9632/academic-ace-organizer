
import { Task } from "@/components/TaskCard";
import { addDays, subDays } from "date-fns";

// Helper to generate a random ID
const generateId = () => Math.random().toString(36).substring(2, 9);

// Sample data for tasks
export const sampleTasks: Task[] = [
  {
    id: generateId(),
    title: "Database Systems Assignment",
    description: "Complete SQL queries and database design for assignment 3",
    priority: "high",
    dueDate: addDays(new Date(), 1),
    isCompleted: false,
    course: "CS402 - Database Systems"
  },
  {
    id: generateId(),
    title: "Psychology Research Paper",
    description: "2000-word research paper on cognitive behavioral therapies",
    priority: "high",
    dueDate: addDays(new Date(), 2),
    isCompleted: false,
    course: "PSY301 - Advanced Psychology"
  },
  {
    id: generateId(),
    title: "Math Problem Set",
    description: "Differential equations problem set #5",
    priority: "medium",
    dueDate: new Date(), // Today
    isCompleted: false,
    course: "MATH230 - Differential Equations"
  },
  {
    id: generateId(),
    title: "Group Project Meeting",
    description: "Prepare slides for the meeting with project team",
    priority: "medium",
    dueDate: addDays(new Date(), 4),
    isCompleted: false,
    course: "ENG415 - Technical Writing"
  },
  {
    id: generateId(),
    title: "Physics Lab Report",
    description: "Write up results for the pendulum experiment",
    priority: "low",
    dueDate: addDays(new Date(), 7),
    isCompleted: false,
    course: "PHY220 - Mechanics"
  },
  {
    id: generateId(),
    title: "Submit Course Registration",
    description: "Register for next semester's courses before deadline",
    priority: "high",
    dueDate: addDays(new Date(), 10),
    isCompleted: false
  },
  {
    id: generateId(),
    title: "History Quiz Preparation",
    description: "Study chapters 5-7 for pop quiz",
    priority: "medium",
    dueDate: addDays(new Date(), 3),
    isCompleted: true,
    course: "HIST102 - Modern History"
  },
  {
    id: generateId(),
    title: "CS Programming Exercise",
    description: "Complete the recursive algorithm exercises",
    priority: "low",
    dueDate: subDays(new Date(), 1), // Yesterday (overdue)
    isCompleted: false,
    course: "CS305 - Algorithms"
  }
];

// Sample data for classes in the timetable
export interface Class {
  id: string;
  name: string;
  startTime: string; // in "HH:MM" format
  endTime: string; // in "HH:MM" format
  day: number; // 0 (Monday) to 6 (Sunday)
  location: string;
  type: "lecture" | "lab" | "tutorial" | "exam";
}

export const sampleClasses: Class[] = [
  {
    id: generateId(),
    name: "CS402 Database Systems",
    startTime: "9:00",
    endTime: "11:00",
    day: 0, // Monday
    location: "Building A, Room 101",
    type: "lecture"
  },
  {
    id: generateId(),
    name: "CS402 Lab",
    startTime: "14:00",
    endTime: "16:00",
    day: 0, // Monday
    location: "Computer Lab 3",
    type: "lab"
  },
  {
    id: generateId(),
    name: "MATH230 Differential Equations",
    startTime: "11:00",
    endTime: "13:00",
    day: 1, // Tuesday
    location: "Math Building, Room 202",
    type: "lecture"
  },
  {
    id: generateId(),
    name: "PSY301 Advanced Psychology",
    startTime: "15:00",
    endTime: "17:00",
    day: 1, // Tuesday
    location: "Social Sciences, Room 305",
    type: "lecture"
  },
  {
    id: generateId(),
    name: "PHY220 Tutorial",
    startTime: "10:00",
    endTime: "11:00",
    day: 2, // Wednesday
    location: "Physics Building, Room 110",
    type: "tutorial"
  },
  {
    id: generateId(),
    name: "CS305 Algorithms",
    startTime: "13:00",
    endTime: "15:00",
    day: 2, // Wednesday
    location: "Building B, Room 204",
    type: "lecture"
  },
  {
    id: generateId(),
    name: "ENG415 Technical Writing",
    startTime: "9:00",
    endTime: "11:00",
    day: 3, // Thursday
    location: "Arts Building, Room A12",
    type: "lecture"
  },
  {
    id: generateId(),
    name: "HIST102 Modern History",
    startTime: "13:00",
    endTime: "15:00",
    day: 3, // Thursday
    location: "History Building, Room H1",
    type: "lecture"
  },
  {
    id: generateId(),
    name: "PHY220 Lab",
    startTime: "10:00",
    endTime: "13:00",
    day: 4, // Friday
    location: "Physics Lab 2",
    type: "lab"
  },
  {
    id: generateId(),
    name: "MATH230 Tutorial",
    startTime: "14:00",
    endTime: "15:00",
    day: 4, // Friday
    location: "Math Building, Room 105",
    type: "tutorial"
  },
  {
    id: generateId(),
    name: "CS305 Midterm Exam",
    startTime: "10:00",
    endTime: "12:00",
    day: 5, // Saturday
    location: "Examination Hall A",
    type: "exam"
  }
];
