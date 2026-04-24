import React, { ReactElement, SyntheticEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AppBar from "@mui/material/AppBar";
import { Typography } from '@mui/material';
import { Toolbar } from '@mui/material';
import SportsEsportsOutlinedIcon from "@mui/icons-material/SportsEsportsOutlined";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Button from '@mui/material/Button';


const Header = ():ReactElement=> {

    const [valuee, setValuee] = useState<number | null>(null); 
    const navigate = useNavigate();

    const handleChange = (
      event: SyntheticEvent<Element, Event>,
      value: any
    ) => {
      setValuee(value);
    };
  return (
    <div className="header">
      <AppBar sx={{ background: "black" }}>
        <Toolbar>
          <SportsEsportsOutlinedIcon
            sx={{
              marginRight: "10px",
              fontSize: 50,
              color: "rgb(255, 0, 0)",
              border: "2px",
              cursor: "pointer",
            }}
          />
          <Typography
            sx={{ marginRight: "20vw", fontSize: 20, cursor: "pointer" }}
          >
            PARSH
          </Typography>
          <Tabs value={valuee} onChange={handleChange} textColor="inherit">
            <Tab label="Product" value={1} sx={{ margin: "10px" }} />
            <Tab label="Service" value={2} sx={{ margin: "10px" }} />
            <Tab label="About" value={3} sx={{ margin: "10px" }} />
            <Tab label="contact" value={4} sx={{ margin: "10px" }} />
            <Tab label="Community" value={5} sx={{ margin: "10px" }} />
          </Tabs>
          <Button
            sx={{
              marginLeft: "auto",
              borderRadius: "20px",
              width: "8vw",
              background: "rgb(0, 183, 255)",
            }}
            variant="contained"
            onClick={() => {
              navigate("/login");
            }}
          >
            Login
          </Button>
          <Button
            sx={{
              marginLeft: "10px",
              borderRadius: "20px",
              width: "8vw",
              background: "rgb(0, 183, 255)",
            }}
            variant="contained"
            onClick={() => {
              navigate("/register");
            }}
          >
            SignUp
          </Button>
        </Toolbar>
      </AppBar>
    </div>
  );
}

export default Header