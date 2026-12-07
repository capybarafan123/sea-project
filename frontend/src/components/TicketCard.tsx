import {
  Avatar,
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Stack,
  Tooltip,
  Typography,
  type ChipProps,
} from "@mui/material";

import { type Ticket, type Priority } from "../api/types";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

const avatarSx = { width: 24, height: 24, fontSize: 12 };

const priorityColour: Record<Priority, ChipProps["color"]> = {
  Highest: "error",
  High: "warning",
  Medium: "info",
  Low: "default",
};

export default function TicketCard({
  ticket,
  selectedTicketId,
  setSelectedTicketId,
}: {
  ticket: Ticket;
  selectedTicketId: number | null;
  setSelectedTicketId: (ticketId: number) => void;
}) {
  return (
    <Card key={ticket.id}>
      <CardActionArea
        onClick={() => {
          setSelectedTicketId(ticket.id);
        }}
      >
        <CardContent sx={{ p: 1.5, "&:last-child": { pb: 1.5 } }}>
          <Typography variant="body2" gutterBottom>
            {ticket.title}
          </Typography>

          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography variant="caption" color="text.secondary">
              {ticket.key}
            </Typography>
            <Chip
              label={ticket.priority}
              size="small"
              variant="outlined"
              color={priorityColour[ticket.priority]}
            />
            <Box sx={{ flexGrow: 1 }} />
            <Tooltip title={ticket.assignee ?? "Unassigned"}>
              <Avatar sx={avatarSx}>
                {ticket.assignee ? getInitials(ticket.assignee) : undefined}
              </Avatar>
            </Tooltip>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
