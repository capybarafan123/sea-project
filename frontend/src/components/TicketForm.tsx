import {
  Alert,
  Box,
  Button,
  Divider,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import {
  type Priority,
  type Ticket,
  type Column,
  type TicketUpdate,
} from "../api/types";
import { useState } from "react";

const priorities: Priority[] = ["Highest", "High", "Medium", "Low"];

interface TicketFormProps {
  ticket: Ticket;
  columns: Column[];
  onClose: () => void;
  onSave: (ticketId: number, changes: TicketUpdate) => void;
  onDelete: (ticketId: number) => void;
  pending?: boolean;
  error?: string | null;
}

export default function TicketForm({
  ticket,
  columns,
  onClose,
  onSave,
  onDelete,
  pending,
  error,
}: TicketFormProps) {
  const [draft, setDraft] = useState<Ticket>(ticket);
  const titleMissing = draft.title.trim() === "";

  function update<K extends keyof Ticket>(field: K, value: Ticket[K]) {
    setDraft((prev) => ({ ...prev, [field]: value }));
  }

  const handleSave = () =>
    onSave(ticket.id, {
      title: draft.title.trim(),
      description: draft.description?.trim() || null,
      priority: draft.priority,
      assignee: draft.assignee?.trim() || null,
      column_id: draft.column_id,
    });
  const handleDelete = () => onDelete(ticket.id);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {error && (
        <Box sx={{ p: 2 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      )}

      <Stack direction="row" sx={{ alignItems: "center", px: 3, py: 1.5 }}>
        <Typography variant="h3" color="text.secondary">
          {ticket.key}
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        <IconButton aria-label="Close" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Stack>
      <Divider />

      <Stack spacing={2.5} sx={{ p: 3, flex: 1, overflowY: "auto" }}>
        <TextField
          label="Title"
          value={draft.title}
          onChange={(e) => update("title", e.target.value)}
          error={titleMissing}
          helperText={titleMissing ? "Enter a title for the ticket" : " "}
          required
          multiline
          fullWidth
        />
        <TextField
          label="Description"
          value={draft.description ?? ""}
          onChange={(e) => update("description", e.target.value)}
          multiline
          minRows={6}
          fullWidth
        />
        <TextField
          select
          label="Status"
          value={draft.column_id}
          onChange={(e) => update("column_id", parseInt(e.target.value))}
        >
          {columns.map((column) => (
            <MenuItem key={column.id} value={column.id}>
              {column.title}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Priority"
          value={draft.priority}
          onChange={(e) => update("priority", e.target.value as Priority)}
        >
          {priorities.map((priority: Priority) => (
            <MenuItem key={priority} value={priority}>
              {priority}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Assignee"
          value={draft.assignee ?? ""}
          onChange={(e) => update("assignee", e.target.value || null)}
        />
      </Stack>

      <Divider />
      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        sx={{ alignItems: "center", p: 2 }}
      >
        <Button
          color="error"
          onClick={handleDelete}
          sx={{ mr: "auto" }}
          loading={pending}
        >
          Delete
        </Button>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          loading={pending}
          variant="contained"
          disabled={titleMissing}
          onClick={handleSave}
        >
          Save changes
        </Button>
      </Stack>
    </Box>
  );
}
