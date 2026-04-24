import React, { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import Style from './Style';
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Header from "./component/Header";
import Footer from "./component/Footer";
import img from "./pexels-samphan-korwong-6949272.jpg";
import nignt from "./nightlife.jpg"
import lonndon from "./London_midium.jpg";
import david from "./david.jpg";

interface Props {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window?: () => Window;
}

const drawerWidth = 240;
const navItems = ["SignIn", "Sign Up", "Contact"];

const MainComponent: React.FC = (props: Props) => {
  const [showLogin, setShowLogin] = useState<boolean>(true);
  const handleLogin = (userData: { email: string; password: string }) => {
    console.log("Logging in with:", userData);
  };

  const handleReg = (userdata: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    phoneNumber: string;
    countryCode: string;
  }) => {
    console.log("Sign up in with:", userdata);
  };

  const navigate = useNavigate();

  const handleShowing = () => {
    setShowLogin(!showLogin);
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };





const { window } = props;
const [mobileOpen, setMobileOpen] = React.useState(false);

const handleDrawerToggle = () => {
  setMobileOpen((prevState) => !prevState);
};

const drawer = (
  <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
    <Typography variant="h6" sx={{ my: 2 }}>
      MUI
    </Typography>
    <Divider />
    <List>
      {navItems.map((item) => (
        <ListItem key={item} disablePadding>
          <ListItemButton sx={{ textAlign: "center" , backgroundColor: "rgb(232, 218, 218)"  }}>
            <ListItemText
              primary={item}
              sx={{ color: "black"}}
            />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  </Box>
);

const container =
  window !== undefined ? () => window().document.body : undefined;




  return (
    <div>
      <Header />

      <div
        style={{
          height: "100vh",
          marginTop: "9vh",
          backgroundColor: "rgba(255,255,255,0.1)",
          backgroundImage: `url(${david})`,

          backgroundSize: "cover",
        }}
      >
        <div className="design1">
          <p
            style={{
              marginTop: "20px",
              fontSize: 200,
              display: "inline-block",
            }}
          >
            We Make
          </p>
        </div>
        <div className="design2">
          <p style={{ fontSize: 200 }}>Future</p>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <button className="mcbtn1" onClick={handleShowing}>
            Login
          </button>

          <button className="mcbtn2" onClick={handleRegister}>
            register
          </button>
        </div>
      </div>
    </div>
  );
};

export default MainComponent