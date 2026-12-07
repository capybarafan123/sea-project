// Where server data meets React. Components use these hooks and never
// call fetch, handle promises or manage loading state themselves.

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getBoard, updateTicket } from "../api/boards";
import type { TicketUpdate } from "../api/types";

// One place that defines cache keys, so reads and invalidations can't drift apart
export const boardKeys = {
  detail: (boardId: number) => ["boards", boardId] as const,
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
