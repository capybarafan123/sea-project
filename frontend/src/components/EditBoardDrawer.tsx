import { Drawer } from "@mui/material";
import type { Board, BoardUpdate } from "../api/types";

import EditBoardForm from "./EditBoardForm";

interface EditBoardDrawerProps {
  board: Board;
  drawerOpen: boolean;
  onClose: () => void;
  onSave: (boardId: number, changes: BoardUpdate) => void;
  pending?: boolean;
  error?: string;
}

export default function EditBoardDrawer({
  board,
  drawerOpen,
  onClose,
  onSave,
  pending,
  error,
}: EditBoardDrawerProps) {
  return (
    <Drawer
      anchor="right"
      open={drawerOpen}
      onClose={onClose}
      slotProps={{ paper: { sx: { width: "70vw", zIndex: 100 } } }}
    >
      {drawerOpen && (
        <EditBoardForm
          pending={pending}
          error={error}
          board={board}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </Drawer>
  );
}
