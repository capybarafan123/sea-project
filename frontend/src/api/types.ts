export type Priority = "Highest" | "High" | "Medium" | "Low";

export const PRIORITIES: Priority[] = ["Highest", "High", "Medium", "Low"];

export interface Ticket {
  id: number;
  key: string;
  title: string;
  description: string | null;
  priority: Priority;
  assignee: string | null;
  column_id: number;
  position: number;
}

export interface Column {
  id: number;
  title: string;
  position: number;
  tickets: Ticket[];
}

export interface Board {
  id: number;
  name: string;
  columns: Column[];
}

// Body of PATCH /tickets/{id}: every field optional, only sent fields change
export type TicketUpdate = Partial<
  Pick<Ticket, "title" | "description" | "priority" | "assignee" | "column_id">
>;

export type BoardUpdate = Partial<Pick<Board, "name">>;
