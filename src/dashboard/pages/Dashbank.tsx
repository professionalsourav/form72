import React from "react";
import Sidenav from "../Sidenav";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import DashHeader from "../DashHeader";

const Dashbank = () => {
  return (
    <div>
      <DashHeader />
      <Box sx={{ display: "flex" }}>
        <Sidenav />
        <Box component="main" sx={{ flexGrow: 1, p: 2, marginTop: 6 }}>
          <h1>Setting</h1>
        </Box>
      </Box>
    </div>
  );
};

export default Dashbank;
