import {
  Drawer,
  Toolbar,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  ListSubheader,
  Skeleton,
} from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";
import { useBoards } from "../hooks/useBoard";

interface SideBarProps {
  setPage: (page: string) => void;
}

export default function SideBar({ setPage }: SideBarProps) {
  const drawerWidth = 240;

  const { data: boards, isPending, isError } = useBoards();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" },
        zIndex: 0,
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: "auto" }}>
        <List>
          <ListSubheader>Boards</ListSubheader>
          {isPending ? (
            [...Array(5)].map((_, index) => (
              <Skeleton
                key={index}
                variant="rectangular"
                width={210}
                height={40}
                sx={{ margin: 1 }}
              />
            ))
          ) : isError ? (
            <ListItem>
              <ListItemText primary="Error loading boards" />
            </ListItem>
          ) : (
            boards?.map((board) => (
              <ListItem key={board.id} disablePadding>
                <ListItemButton onClick={() => setPage(`board ${board.id}`)}>
                  <ListItemText primary={board.name} />
                </ListItemButton>
              </ListItem>
            ))
          )}
        </List>
        <Divider />
        <List>
          <ListSubheader>Admin</ListSubheader>
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <PeopleIcon />
              </ListItemIcon>
              <ListItemText primary={"Users"} />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
}
