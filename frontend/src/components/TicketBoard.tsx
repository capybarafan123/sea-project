import { useState } from "react";

import TicketDrawer from "./TicketDrawer";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  TextField,
} from "@mui/material";
import React from "react";
import TicketColumn from "./TicketColumn";

import { useBoard, useUpdateTicket } from "../hooks/useBoard";
import type { Ticket } from "../api/types";

interface TicketBoardProps {
  boardId: number;
}

export default function TicketBoard({ boardId }: TicketBoardProps) {
  const { data: board, isPending, isError, error, refetch } = useBoard(boardId);
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const updateTicket = useUpdateTicket(boardId);

  function handleSave(ticketId: number, changes: Partial<Ticket>) {
    updateTicket.mutate(
      { ticketId, changes },
      {
        onSuccess: () => {
          setSelectedTicketId(null);
        },
      },
    );
  }

  if (isPending) {
    return <CircularProgress />;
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
          <Button variant="text" sx={{ flexShrink: 0 }}>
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
        selectedTicket={selectedTicket}
        onClose={() => {
          setSelectedTicketId(null);
        }}
        onSave={handleSave}
      />
    </>
  );
}
