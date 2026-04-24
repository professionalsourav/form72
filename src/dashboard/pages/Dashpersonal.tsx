import React from 'react'
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import Sidenav from "../Sidenav"
import DashHeader from "../DashHeader";

const Dashpersonal = () => {
  return (
    <div>
      <DashHeader />
      <Box sx={{ display: "flex" }}>
        <Sidenav />

        <Box component="main" sx={{ flexGrow: 1, p: 2, marginTop: 6 }}>
          <h1>Personal</h1>
        </Box>
      </Box>
    </div>
  );
}

export default Dashpersonal