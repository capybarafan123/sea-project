import { apiRequest } from "./client";
import type { Board, BoardUpdate, Ticket, TicketUpdate } from "./types";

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

export function updateBoard(
  boardId: number,
  changes: Partial<BoardUpdate>,
): Promise<Board> {
  return apiRequest<Board>(`/boards/${boardId}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteTicket(ticketId: number): Promise<void> {
  return apiRequest<void>(`/tickets/${ticketId}`, {
    method: "DELETE",
  });
}

export function getBoards(): Promise<Board[]> {
  return apiRequest<Board[]>(`/boards`);
}
