import {
  AppBar,
  Box,
  Toolbar,
  Typography,
} from '@mui/material';

import './App.css';
import TicketBoard from './components/TicketBoard';





function App() {

  return (
    <Box sx={{ height: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div">
            Agile
          </Typography>
        </Toolbar>
      </AppBar>
      <TicketBoard boardId={1}/>
    </Box>
  );
}

export default App;