import { Drawer } from "@mui/material";

import { type Ticket, type Column, type TicketUpdate } from "../api/types";

import TicketForm from "./TicketForm";

interface TicketDrawerProps {
  columns: Column[];
  selectedTicket: Ticket | null;
  onClose: () => void;
  onSave: (ticketId: number, changes: TicketUpdate) => void;
  onDelete: (ticketId: number) => void;
  pending?: boolean;
  error?: string | null;
}

export default function TicketDrawer({
  columns,
  selectedTicket,
  onClose,
  onSave,
  onDelete,
  pending,
  error,
}: TicketDrawerProps) {
  return (
    <Drawer
      anchor="right"
      open={selectedTicket !== null}
      onClose={onClose}
      slotProps={{ paper: { sx: { width: "70vw", zIndex: 100 } } }}
    >
      {selectedTicket && (
        <>
          <TicketForm
            columns={columns}
            key={selectedTicket.id}
            ticket={selectedTicket}
            onClose={onClose}
            onSave={onSave}
            onDelete={onDelete}
            pending={pending}
            error={error}
          />
        </>
      )}
    </Drawer>
  );
}
