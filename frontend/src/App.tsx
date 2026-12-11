import { Box } from "@mui/material";

import "./App.css";
import TopBar from "./components/TopBar";

import PageContent from "./components/PageContent";
import SideBar from "./components/SideBar";
import React from "react";

function App() {
  const [page, setPage] = React.useState("board 1");

  return (
    <Box sx={{ height: "100dvh", display: "flex", flexDirection: "column" }}>
      <TopBar />
      <Box sx={{ flex: 1, minHeight: 0, display: "flex" }}>
        <SideBar setPage={setPage} />
        <PageContent page={page} setPage={setPage} />
      </Box>
    </Box>
  );
}

export default App;
