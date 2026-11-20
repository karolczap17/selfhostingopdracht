export type Status = 'todo' | 'done' | 'postponed';

export interface Task {
  id: number;
  title: string;
  date: Date;
  status: Status;
}