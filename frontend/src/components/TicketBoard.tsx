import { useState } from "react";

import TicketDrawer from "./TicketDrawer";
import { Alert, Box, Button, CircularProgress, Container } from "@mui/material";
import React from "react";
import TicketColumn from "./TicketColumn";

import { useBoard } from "../hooks/useBoard";

export default function TicketBoard({ boardId }: { boardId: number }) {
  const { data: board, isPending, isError, error, refetch } = useBoard(boardId);
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);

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
    <React.Fragment>
      <Container
        maxWidth={false}
        sx={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          py: 2,
        }}
      >
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            gap: 2,
            overflowX: "auto",
            pb: 1,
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
        ticket={selectedTicket}
        onClose={() => {
          setSelectedTicketId(null);
        }}
      />
    </React.Fragment>
  );
}
