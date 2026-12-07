import { Drawer } from "@mui/material";

import { type Ticket, type Column } from "../api/types";
import React from "react";

import TicketForm from "./TicketForm";

interface TicketDrawerProps {
  columns: Column[];
  selectedTicket: Ticket | null;
  onClose: () => void;
  onSave: (ticketId: number, changes: Partial<Ticket>) => void;
}

export default function TicketDrawer({
  columns,
  selectedTicket,
  onClose,
  onSave,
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
          />
        </>
      )}
    </Drawer>
  );
}
