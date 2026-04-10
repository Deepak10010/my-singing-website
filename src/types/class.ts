export interface ClassSession {
  id: string;
  name: string;
  dayOfWeek: string;
  time: string;
  location: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  description: string;
  registrationUrl: string;
  spotsAvailable: number;
  price: string;
}
