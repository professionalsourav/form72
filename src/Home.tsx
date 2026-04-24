import React from "react";
import Sidenav from "./dashboard/Sidenav";
import Box from "@mui/material/Box";
import { Stack,Typography, Grid, Paper } from '@mui/material';
import DashHeader from "./dashboard/DashHeader"
import { useRegisterContext } from "./context/RegistrationForm";


const Home = () => {

   const { formData } = useRegisterContext();


      const savedUserData = localStorage.getItem("formData");
      const userData = savedUserData ? JSON.parse(savedUserData) : null;

    return (
      <>
        <DashHeader />
        <Box sx={{ display: "flex" }}>
          <Sidenav />

          <Box component="main" sx={{ flexGrow: 1, p: 2, marginTop: 6 }}>
            <Grid container spacing={2} marginTop={5}>
              <Grid item xs={12} md={12} textAlign={{ md: "center" }}>
                <Typography variant="h4" fontWeight={650}>
                  data from localstorage:
                </Typography>
                <br />
                <Typography variant="h4" fontWeight={650}>
                  {userData.firstName} {userData.lastName}
                </Typography>
              </Grid>
              <Grid item xs={7} md={3}>
                <Paper style={{ padding: 10 }}>
                  <Typography variant="body1" fontWeight={650}>
                    first Name:
                  </Typography>
                  <Typography variant="body1">{userData.firstName}</Typography>
                </Paper>
              </Grid>
              <Grid item xs={7} md={3}>
                <Paper style={{ padding: 10 }}>
                  <Typography variant="body1" fontWeight={650}>
                    Last Name:
                  </Typography>
                  <Typography variant="body1">{userData.lastName}</Typography>
                </Paper>
              </Grid>
              <Grid item xs={7} md={3}>
                <Paper style={{ padding: 10 }}>
                  <Typography variant="body1" fontWeight={650}>
                    Email:
                  </Typography>
                  <Typography variant="body1">{userData.email}</Typography>
                </Paper>
              </Grid>
              <Grid item xs={7} md={3}>
                <Paper style={{ padding: 10 }}>
                  <Typography variant="body1" fontWeight={650}>
                    Phone Number:
                  </Typography>
                  <Typography variant="body1">
                    {userData.phoneNumber}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>

            <Grid container spacing={2} marginTop={5}>
              <Grid item xs={12} md={12} textAlign={{ md: "center" }}>
                <Typography variant="h4" fontWeight={650}>
                  data from context api:
                </Typography>
                <br />
                <Typography variant="h4" fontWeight={650}>
                  {formData.firstName} {formData.lastName}
                </Typography>
              </Grid>
              <Grid item xs={7} md={3}>
                <Paper style={{ padding: 10 }}>
                  <Typography variant="body1" fontWeight={650}>
                    first Name:
                  </Typography>
                  <Typography variant="body1">{formData.firstName}</Typography>
                </Paper>
              </Grid>
              <Grid item xs={7} md={3}>
                <Paper style={{ padding: 10 }}>
                  <Typography variant="body1" fontWeight={650}>
                    Last Name:
                  </Typography>
                  <Typography variant="body1">{formData.lastName}</Typography>
                </Paper>
              </Grid>
              <Grid item xs={7} md={3}>
                <Paper style={{ padding: 10 }}>
                  <Typography variant="body1" fontWeight={650}>
                    Email:
                  </Typography>
                  <Typography variant="body1">{formData.email}</Typography>
                </Paper>
              </Grid>
              <Grid item xs={7} md={3}>
                <Paper style={{ padding: 10 }}>
                  <Typography variant="body1" fontWeight={650}>
                    Phone Number:
                  </Typography>
                  <Typography variant="body1">
                    {formData.phoneNumber}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
            {/* <div className="homediv">
              <h1> data from localStorage:</h1>
              <h1>
                {userData.firstName} {userData.lastName}
              </h1>
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Phone Number</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{userData.firstName}</td>
                    <td>{userData.lastName}</td>
                    <td>{userData.email}</td>
                    <td>{userData.phoneNumber}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="homediv">
              <h1> data from Context Api:</h1>
              <h1>
                {formData.firstName} {formData.lastName}
              </h1>
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Phone Number</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{formData.firstName}</td>
                    <td>{formData.lastName}</td>
                    <td>{formData.email}</td>
                    <td>{formData.phoneNumber}</td>
                  </tr>
                </tbody>
              </table>
            </div> */}
          </Box>
        </Box>
      </>
    );

}

export default Home