import {
  Box,
  Stack,
  Typography,
  Divider,
  TextField,
  Button,
  IconButton,
  Alert,
} from "@mui/material";
import { useState } from "react";
import type { Board, BoardUpdate } from "../api/types";
import CloseIcon from "@mui/icons-material/Close";

interface EditBoardFormProps {
  board: Board;
  onClose: () => void;
  onSave: (boardId: number, changes: BoardUpdate) => void;
  pending?: boolean;
  error?: string;
}

export default function EditBoardForm({
  board,
  onClose,
  onSave,
  pending,
  error,
}: EditBoardFormProps & { pending?: boolean; error?: string }) {
  const [draft, setDraft] = useState<Board>(board);
  const titleMissing = draft.name.trim() === "";

  function update<K extends keyof Board>(field: K, value: Board[K]) {
    setDraft((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {error && (
        <Box sx={{ p: 2 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      )}
      <Stack direction="row" sx={{ alignItems: "center", px: 3, py: 1.5 }}>
        <Typography variant="h3" color="text.secondary">
          {board.name}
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
          value={draft.name}
          onChange={(e) => update("name", e.target.value)}
          error={titleMissing}
          helperText={titleMissing ? "Enter a title for the board" : " "}
          required
          multiline
          fullWidth
        />
      </Stack>
      <Divider />
      <Stack
        direction="row"
        spacing={1}
        sx={{ justifyContent: "flex-end", p: 2 }}
      >
        <Button onClick={onClose}>Cancel</Button>
        <Button
          loading={pending}
          variant="contained"
          disabled={titleMissing}
          onClick={() => onSave(board.id, { name: draft.name.trim() })}
        >
          Save changes
        </Button>
      </Stack>
    </Box>
  );
}
