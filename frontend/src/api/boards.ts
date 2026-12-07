import { apiRequest } from "./client";
import type { Board, Ticket, TicketUpdate } from "./types";

export function getBoard(boardId: number): Promise<Board> {
  return apiRequest<Board>(`/boards/${boardId}`);
}

export function updateTicket(
  ticketId: number,
  changes: TicketUpdate,
): Promise<Ticket> {
  return apiRequest<Ticket>(`/tickets/${ticketId}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}
