import { Box } from "@mui/material";

import "./App.css";
import TicketBoard from "./components/TicketBoard";
import TopBar from "./components/TopBar";
import SideBar from "./components/SideBar";
import React from "react";

function App() {
  const [page, setPage] = React.useState("board 1");

  return (
    <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column" }}>
      <TopBar />
      <Box sx={{ flex: 1, minHeight: 0, display: "flex" }}>
        <SideBar setPage={setPage} />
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
            <TicketBoard boardId={parseInt(page.split(" ")[1])} />
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default App;
