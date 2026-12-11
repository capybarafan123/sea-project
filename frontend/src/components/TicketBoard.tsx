import { useState } from "react";

import TicketDrawer from "./TicketDrawer";
import {
  Alert,
  Box,
  Button,

  Container,
  TextField,
} from "@mui/material";

import TicketColumn from "./TicketColumn";

import {
  useBoard,
  useDeleteTicket,
  useUpdateBoard,
  useUpdateTicket,
} from "../hooks/useBoard";
import type { BoardUpdate, TicketUpdate } from "../api/types";
import EditBoardDrawer from "./EditBoardDrawer";
import BoardSkeleton from "./BoardSkeleton";

interface TicketBoardProps {
  boardId: number;
}

export default function TicketBoard({ boardId }: TicketBoardProps) {
  const { data: board, isPending, isError, error, refetch } = useBoard(boardId);
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const updateTicket = useUpdateTicket(boardId);
  const updateBoard = useUpdateBoard();
  const deleteTicket = useDeleteTicket(boardId);
  const [editBoardDrawerOpen, setEditBoardDrawerOpen] = useState(false);

  const handleCloseTicketDrawer = () => {
    setSelectedTicketId(null);
  };
  const handleCloseEditBoardDrawer = () => {
    setEditBoardDrawerOpen(false);
  };

  function handleBoardSave(boardId: number, changes: BoardUpdate) {
    updateBoard.mutate(
      { boardId, changes },
      {
        onSuccess: () => {
          setEditBoardDrawerOpen(false);
        },
      },
    );
  }

  function handleTicketSave(ticketId: number, changes: TicketUpdate) {
    updateTicket.mutate(
      { ticketId, changes },
      {
        onSuccess: () => {
          setSelectedTicketId(null);
        },
      },
    );
  }

  function handleTicketDelete(ticketId: number) {
    deleteTicket.mutate(
      { ticketId },
      {
        onSuccess: () => {
          setSelectedTicketId(null);
        },
      },
    );
  }

  if (isPending) {
    return <BoardSkeleton columnCount={6} />;
  }

  if (isError) {
    return (
      <Box sx={{ p: 2 }}>
        <Alert
          severity="error"
          action={
            <Button color="inherit" onClick={() => refetch()}>
              Retry
            </Button>
          }
        >
          {error.message}
        </Alert>
      </Box>
    );
  }

  const selectedTicket =
    board.columns
      .flatMap((column) => column.tickets)
      .find((t) => t.id === selectedTicketId) ?? null;

  return (
    <>
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          p: 1.5,
          gap: 1.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <TextField
            label="Filter tickets"
            variant="outlined"
            sx={{ flex: 1 }}
          />
          <Button
            variant="text"
            sx={{ flexShrink: 0 }}
            onClick={() => setEditBoardDrawerOpen(true)}
          >
            Edit board
          </Button>
        </Box>
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            gap: 1.5,
            overflowX: "auto",
          }}
        >
          {board.columns.map((column) => (
            <TicketColumn
              selectedTicketId={selectedTicketId}
              setSelectedTicketId={setSelectedTicketId}
              column={column}
              key={column.id}
            />
          ))}
        </Box>
      </Container>
      <TicketDrawer
        columns={board.columns}
        pending={updateTicket.isPending}
        error={updateTicket.error?.message}
        selectedTicket={selectedTicket}
        onClose={handleCloseTicketDrawer}
        onSave={handleTicketSave}
        onDelete={handleTicketDelete}
      />
      <EditBoardDrawer
        board={board}
        pending={updateBoard.isPending}
        error={updateBoard.error?.message}
        drawerOpen={editBoardDrawerOpen}
        onClose={handleCloseEditBoardDrawer}
        onSave={handleBoardSave}
      />
    </>
  );
}
