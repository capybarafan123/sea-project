import { Box, Paper, Skeleton, Stack } from "@mui/material";

const CARDS_PER_COLUMN = [3, 2, 4, 1, 3, 2, 3];
const CARD_HEIGHT = 88;

interface BoardSkeletonProps {
  columnCount?: number;
}

export default function BoardSkeleton({ columnCount = 6 }: BoardSkeletonProps) {
  return (
    <Box
      sx={{
        flex: 1,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        p: 1.5,
        gap: 1.5,
      }}
      aria-busy="true"
      aria-label="Loading board"
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Skeleton variant="rounded" height={56} sx={{ flex: 1 }} />
        <Skeleton variant="rounded" width={96} height={36} />
      </Box>

      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          gap: 1.5,
          overflowX: "hidden",
        }}
      >
        {Array.from({ length: columnCount }, (_, columnIndex) => (
          <Paper
            key={columnIndex}
            variant="outlined"
            sx={{
              flex: "1 0 260px",
              p: 1,
              bgcolor: "grey.100",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1.5,
              }}
            >
              <Skeleton width="45%" />
              <Skeleton variant="rounded" width={28} height={24} />
            </Stack>

            <Stack spacing={1}>
              {Array.from(
                {
                  length:
                    CARDS_PER_COLUMN[columnIndex % CARDS_PER_COLUMN.length],
                },
                (_, cardIndex) => (
                  <Skeleton
                    key={cardIndex}
                    variant="rounded"
                    height={CARD_HEIGHT}
                  />
                ),
              )}
            </Stack>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
