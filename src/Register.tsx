import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";
import { updateFormData } from "./Redux/formDataSlice";

import "react-phone-number-input/style.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./Register.css";

import { Link } from "react-router-dom";

import { Box, Typography, useMediaQuery, makeStyles } from "@mui/material";
import img from "./pexels-samphan-korwong-6949272.jpg"


import HowToRegOutlinedIcon from "@mui/icons-material/HowToRegOutlined";



import { MuiTelInput } from "mui-tel-input";

import 'react-phone-number-input/style.css'; // Import the default stylesheet
import { useRegisterContext } from "./context/RegistrationForm";




interface RegisterFormState {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
 
}


interface SingUpFormProps {
  onRegister: (userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    phoneNumber: string;
   
  }) => void;

  
}



const Register: React.FC<SingUpFormProps> = ({ onRegister }) => {
  const { formData, setFormData , login} = useRegisterContext();
//  useStyles();


  

  const navigate = useNavigate();

   
const [isValid, setIsValid] = useState<boolean>(true);

  

    
  const isSmallScreen = useMediaQuery("(max-width:300px)");

    // const dropdownStyle: React.CSSProperties = {
    //   width: isSmallScreen ? "150px" : "250px",
    // };
    
   const [errors, setErrors] = useState<Partial<RegisterFormState>>({});
    const phoneInputRef = useRef<HTMLInputElement | null>(null);
 const handleChange = (
   e: React.ChangeEvent<HTMLInputElement>
 ) => {
   const { name, value } = e.target;
   setFormData({
     ...formData,
     [name]: value,
   });
   // Clear errors when input changes
   setErrors({
     ...errors,
     [name]: "",
   });
   setIsValid(true); // Reset validation flag on input change
 };


 const handlePhoneChange = (value: string) => {

  
  
  if (value.length < 16) { 
   setFormData({
     ...formData,
     phoneNumber: value,
   });
  }
 };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) =>
  
  {


    
    if (event.key.length === 1 && !/\d/.test(event.key)) {
      // Prevent non-digit characters from being typed
      event.preventDefault();
    }
  };

 

 
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
   

   
    // Validate form
    let newErrors: Partial<RegisterFormState> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
      setErrors(newErrors);
      return;
    } else if (!/^[a-zA-Z\s']+$/.test(formData.firstName)) {
      newErrors.firstName = "name can not have number or spacial character";
      setErrors(newErrors);
      return;
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
      setErrors(newErrors);
      return;
    } else if (!/^[a-zA-Z\s']+$/.test(formData.lastName)) {
      newErrors.lastName = "name can not have number or spacial character";
      setErrors(newErrors);
      return;
    }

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

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      setErrors(newErrors);
      return;
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
      setErrors(newErrors);
      return;
    }
     else if (!/^[0-9+\(\)#\.\s\/ext-]+$/.test(formData.phoneNumber)) {
       newErrors.phoneNumber = "Invalid phone number";
       setErrors(newErrors);
       return;
     }
         
    localStorage.setItem("formData", JSON.stringify(formData));
    console.log("Form data saved:", formData);

        login();
        navigate("/home")
    // If all validations pass, proceed with form submission

  };

 



  return (
    <div
      style={{
        height: "120vh",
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
          minHeight={{ xs: 500, md: 600 }}
          alignItems="center"
          justifyContent={"center"}
          margin={"auto"}
          padding={3}
          borderRadius={5}
          boxShadow={"5px 5px 10px #ccc"}
          sx={{
            ":hover": {
              boxShadow: "10px 10px 20px #ccc",
            },
            backgroundColor: "white",
          }}
        >
          <Typography
            variant={isSmallScreen ? "body1" : "h3"}
            padding={3}
            textAlign="center"
          >
            Signup
          </Typography>

          <TextField
            label="First Name"
            variant="outlined"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.75rem" : "1rem" },
            }}
            fullWidth
            margin="normal"
            error={!!errors.firstName}
            helperText={errors.firstName}
          />
          <TextField
            label="Last Name"
            variant="outlined"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.75rem" : "1rem" },
            }}
            fullWidth
            margin="normal"
            error={!!errors.lastName}
            helperText={errors.lastName}
          />

          <TextField
            label="Email"
            variant="outlined"
            name="email"
            value={formData.email}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.75rem" : "1rem" },
            }}
            fullWidth
            margin="normal"
            error={!!errors.email}
            helperText={errors.email}
          />
          <TextField
            type="password"
            label="Password"
            variant="outlined"
            name="password"
            value={formData.password}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.75rem" : "1rem" },
            }}
            fullWidth
            margin="normal"
            error={!!errors.password}
            helperText={errors.password}
          />

          <TextField
            type="password"
            label="Confirm Password"
            variant="outlined"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.75rem" : "1rem" },
            }}
            fullWidth
            margin="normal"
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
          />

          <MuiTelInput
            inputRef={(ref) => {
              phoneInputRef.current = ref;
            }}
            name="phoneNumber"
            label="Phone Number"
            onChange={handlePhoneChange}
            onKeyDown={handleKeyPress}
            value={formData.phoneNumber}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.5rem" : "1rem" },
            }}
            size={isSmallScreen ? "small" : "medium"}
            defaultCountry="IN"
            fullWidth
            margin="normal"
            error={!!errors.phoneNumber}
            helperText={errors.phoneNumber}
          />

          <Button
            endIcon={<HowToRegOutlinedIcon />}
            disabled={!isValid}
            size={isSmallScreen ? "small" : "large"}
            sx={{ marginTop: 3, borderRadius: 3 }}
            type="submit"
            variant="contained"
            color="warning"
          >
            signup
          </Button>

          <br />
          <Typography variant={isSmallScreen ? "body2" : "body1"}>
            <p>
              already have a account?{" "}
              <Link to={"/login"} color="warning">
                Login
              </Link>
            </p>
          </Typography>
        </Box>
      </form>
    </div>
  );
};

export default Register;
