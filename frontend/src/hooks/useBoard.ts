import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  deleteTicket,
  getBoard,
  getBoards,
  updateBoard,
  updateTicket,
} from "../api/boards";
import type { BoardUpdate, TicketUpdate } from "../api/types";

export const boardKeys = {
  all: ["boards"] as const,
  list: () => [...boardKeys.all, "list"] as const,
  detail: (boardId: number) => [...boardKeys.all, "detail", boardId] as const,
};

export function useBoard(boardId: number) {
  return useQuery({
    queryKey: boardKeys.detail(boardId),
    queryFn: () => getBoard(boardId),
  });
}

interface UpdateTicketVariables {
  ticketId: number;
  changes: TicketUpdate;
}

export function useUpdateTicket(boardId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ticketId, changes }: UpdateTicketVariables) =>
      updateTicket(ticketId, changes),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: boardKeys.detail(boardId) }),
  });
}

interface UpdateBoardVariables {
  boardId: number;
  changes: Partial<BoardUpdate>;
}

export function useUpdateBoard() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ boardId, changes }: UpdateBoardVariables) =>
      updateBoard(boardId, changes),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["boards"] }),
  });
}

interface DeleteTicketVariables {
  ticketId: number;
}

export function useDeleteTicket(boardId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ticketId }: DeleteTicketVariables) => deleteTicket(ticketId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: boardKeys.detail(boardId) }),
  });
}

export function useBoards() {
  return useQuery({
    queryKey: boardKeys.list(),
    queryFn: getBoards,
  });
}