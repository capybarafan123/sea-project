import { Box } from "@mui/material";
import TicketBoard from "./TicketBoard";

interface PageContentProps {
  page: string;
  setPage: (page: string) => void;
}

export default function PageContent({ page }: PageContentProps) {
  const boardId = parseInt(page.split(" ")[1], 10);

  return (
    <>
      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {page.startsWith("board") && (
          <TicketBoard key={boardId} boardId={boardId} />
        )}
      </Box>
    </>
  );
}
