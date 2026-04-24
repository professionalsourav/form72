import React, { useState } from 'react'
import IconButton from "@mui/material/IconButton";
import  MenuIcon  from '@mui/icons-material/Menu';
import  Drawer  from '@mui/material/Drawer';
import  ListItem  from '@mui/material/ListItem';
import { List } from '@mui/icons-material';
import  ListItemText  from '@mui/material/ListItemText';



const Drawerbar = () => {

    const [open, setOpen] = useState(false);

    const toggleDrawer = (open: boolean) => () => {
      setOpen(open);
    };

  return (
    <>
      <IconButton onClick={toggleDrawer(true)}>
        <MenuIcon />
      </IconButton>
      <Drawer anchor="left" open={open} onClose={toggleDrawer(false)}>
        <List>
          <ListItem button>
            <ListItemText primary="Item 1" />
          </ListItem>
          <ListItem button>
            <ListItemText primary="Item 2" />
          </ListItem>
          <ListItem button>
            <ListItemText primary="Item 3" />
          </ListItem>
        </List>
      </Drawer>
    </>
  );
}

export default Drawerbar