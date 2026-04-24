import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import "react-phone-input-2/lib/style.css";

import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { Box, Typography, useMediaQuery, Avatar } from "@mui/material";
import img from "./pexels-samphan-korwong-6949272.jpg";

import LoginOutlinedIcon from "@mui/icons-material/LoginOutlined";
import HowToRegOutlinedIcon from "@mui/icons-material/HowToRegOutlined";
import { Link } from "react-router-dom";
import { useRegisterContext } from "./context/RegistrationForm";
import Grid from "@mui/material/Grid";

interface LoginFormState {
  
  email: string;
  password: string;

}


interface LoginFormProps {
  onLogin: (userData: { email: string; password: string }) => void;
}


const Login: React.FC<LoginFormProps> = ({ onLogin}) => {
  const navigate = useNavigate();
 const {  login } = useRegisterContext();
    


 const [formData, setFormData] = useState<LoginFormState>({
 
   email: "",
   password: "",
  
 });


  const [errors, setErrors] = useState<Partial<LoginFormState>>({});

  const isSmallScreen = useMediaQuery("(max-width:300px)");

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     const { name, value } = e.target;

     setFormData({
       ...formData,
       [name]: value,
     });

     setErrors({
       ...errors,
       [name]: "",
     });
   };

   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
     e.preventDefault();
    //  onLogin(formData);
    console.log(formData)
     
     // Validate form
     const newErrors: Partial<LoginFormState> = {};
    
     if (!formData.email.trim()) {
       newErrors.email = "Email is required";
       setErrors(newErrors);
       return;
     } else if (!/^[^\s@]+@[^\s@]+\.(?:com|in)$/.test(formData.email)) {
       newErrors.email = "Invalid email address";
       setErrors(newErrors);
       return;
     }

     if (!formData.password.trim()) {
       newErrors.password = "Password is required";
       setErrors(newErrors);
       return;
     } else if (formData.password.length < 6) {
       newErrors.password = "Password must be at least 6 characters long";
       setErrors(newErrors);
       return;
     }
      

       const { email, password } = formData;

        const savedUserData = localStorage.getItem("formData");
        const userData = savedUserData ? JSON.parse(savedUserData) : null;
        
          if (email !== userData.email) {
            newErrors.email = "wrong email";
            setErrors(newErrors);
            return;
          }

          
          if (password !== userData.password) {
            newErrors.password = "wrong Password";
            setErrors(newErrors);
            return;
          }
       

         login();
       
        navigate("/home"); 
   };

  return (
    <div
      className="containLOgin"
      style={{
        height: "100vh",
        paddingTop: "5vh",
        paddingBottom: "7vh",
        backgroundImage: `url(${img})`,
        backgroundSize: "cover",
      }}
    >
      <form onSubmit={handleSubmit}>
        <Box
          display="flex"
          flexDirection={"column"}
          maxWidth={{ xs: 200, sm: 400, md: 400, lg: 400, xl: 400 }}
          maxHeight={{ xs: 500, md: 400 }}
          alignItems="center"
          justifyContent={"center"}
          margin={"auto"}
          marginTop={{ xs: 5, md: 8 }}
          padding={3}
          borderRadius={5}
          boxShadow={"5px 5px 10px #ccc"}
          sx={{
            ":hover": {
              boxShadow: "10px 10px 20px #ccc",
            },
            backgroundColor: "#fbfff8",

            height: { xs: "60vh" },
          }}
        >
          <Typography
            variant={isSmallScreen ? "body1" : "h3"}
            padding={{ xs: 3, md: 4 }}
            textAlign="center"
          >
            Login

          
          </Typography>

          <TextField
            label="Email"
            variant="outlined"
            name="email"
            value={formData.email}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            fullWidth
            margin="normal"
            error={!!errors.email}
            helperText={errors.email}
            // sx={{ marginBottom: { md: 5 } }}
          />
          <TextField
            type="password"
            label="Password"
            variant="outlined"
            name="password"
            value={formData.password}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            fullWidth
            margin="normal"
            error={!!errors.password}
            helperText={errors.password}
            // sx={{ marginBottom: { md: 5 } }}
          />

          <Grid container justifyContent="flex-end">
            <Typography
             
              color="textSecondary"
              variant={isSmallScreen ? "body2" : "body1"}
            >
              <Link to="/forgot" style={{ textDecoration: "none" }}>
                Forgot password?
              </Link>
            </Typography>
          </Grid>

          <Button
            endIcon={<LoginOutlinedIcon />}
            sx={{ marginTop: 3, borderRadius: 3 }}
            type="submit"
            size={isSmallScreen ? "small" : "large"}
            variant="contained"
            color="warning"
          >
            Login
          </Button>
          <br />
          <Typography variant={isSmallScreen ? "body2" : "body1"}>
            <p>
              don't have a account?&nbsp;
              <Link to={"/register"} color="warning">
                Signup
              </Link>
            </p>
          </Typography>
        </Box>
      </form>
    </div>
  );
};


export default Login