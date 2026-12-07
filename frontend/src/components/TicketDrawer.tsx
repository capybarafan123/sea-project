import { Drawer } from "@mui/material";

import { type Ticket } from "../api/types";
import React from "react";

import TicketForm from "./TicketForm";

export default function TicketDrawer({
  ticket,
  onClose,
}: {
  ticket: Ticket | null;
  onClose: () => void;
}) {
  function onSave(ticket: Ticket): void {
    throw new Error("Function not implemented.");
  }

  return (
    <Drawer
      anchor="right"
      open={ticket !== null}
      onClose={onClose}
      slotProps={{ paper: { sx: { width: "70vw" } } }}
    >
      {ticket && (
        <React.Fragment>
          <TicketForm
            key={ticket.id}
            ticket={ticket}
            onClose={onClose}
            onSave={onSave}
          />
        </React.Fragment>
      )}
    </Drawer>
  );
}
