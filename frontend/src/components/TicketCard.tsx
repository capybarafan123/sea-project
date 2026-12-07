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

const DESCRIPTION_PREVIEW_LINES = 2;

interface TicketCardProps {
  ticket: Ticket;
  setSelectedTicketId: (ticketId: number) => void;
}

export default function TicketCard({
  ticket,
  setSelectedTicketId,
}: TicketCardProps) {
  return (
    <Card
      sx={{
        flexShrink: 0,

        borderRadius: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardActionArea
        onClick={() => setSelectedTicketId(ticket.id)}
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
        }}
      >
        <CardContent
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            p: 1.5,
            "&:last-child": { pb: 1.5 },
          }}
        >
          <Typography variant="body1">{ticket.title}</Typography>

          {ticket.description && (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                display: "-webkit-box",
                WebkitLineClamp: DESCRIPTION_PREVIEW_LINES,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                wordBreak: "break-word",
              }}
            >
              {ticket.description}
            </Typography>
          )}
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", mt: "auto", pt: 1 }}
          >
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
