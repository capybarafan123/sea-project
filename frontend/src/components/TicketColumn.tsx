import { Chip, Paper, Stack, Typography } from "@mui/material";

import TicketCard from "./TicketCard";

import { type Ticket, type Column } from "../api/types";

export default function TicketColumn({
  column,
  selectedTicketId,
  setSelectedTicketId,
}: {
  column: Column;
  selectedTicketId: number | null;
  setSelectedTicketId: (ticketId: number) => void;
}) {
  const columnTickets = column.tickets;

  return (
    <Paper
      key={column.id}
      variant="outlined"
      sx={{
        flex: "1 0 260px",
        p: 1.5,
        bgcolor: "grey.100",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 1.5 }}
      >
        <Typography variant="subtitle2">{column.title}</Typography>
        <Chip label={columnTickets.length} size="small" />
      </Stack>
      <Stack spacing={1} sx={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
        {columnTickets.length === 0 && (
          <Typography variant="caption" color="text.secondary">
            No tickets
          </Typography>
        )}
        {columnTickets.map((ticket: Ticket) => (
          <TicketCard
            ticket={ticket}
            key={ticket.id}
            selectedTicketId={selectedTicketId}
            setSelectedTicketId={setSelectedTicketId}
          />
        ))}
      </Stack>
    </Paper>
  );
}
