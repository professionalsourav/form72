import React, {  useState } from "react";
import "./Style.css"
import { Button, FormControl,  TextField} from "@mui/material";




interface RegisterFormState {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  countryCode: string;
}

const Style:React.FC = () => {
  const [formData, setFormData] = useState<RegisterFormState>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    countryCode: "+91", // Default country code
  });


  const [errors, setErrors] = useState<Partial<RegisterFormState>>({});

  
 
  const handleChange = (
    e:
       React.ChangeEvent<HTMLInputElement>
     
  ) => {
    const { name, value } = e.target;
   
    
    setFormData({
      ...formData,
      [name]: value,
    });
  

    setErrors({
      ...errors,
      [name]: '',
    });
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Validate form
    const newErrors: Partial<RegisterFormState> = {};
      if (!formData.firstName.trim()) {
        newErrors.firstName = "First name is required";
      } else if (!/^[a-zA-Z]*$/.test(formData.firstName)) {
        newErrors.firstName =
          "First name cannot contain numbers or special characters";
      }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    } else if (!/^[a-zA-Z]+$/.test(formData.lastName.trim())) {
      newErrors.lastName =
        "Last name should contain only alphabetic characters";
    }
     if (!formData.email.trim()) {
       newErrors.email = "Email is required";
     } else if (!/^\S+@\S+\.(com|in)$/.test(formData.email)) {
       newErrors.email = "Email must end with .com or .in";
     }
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
   if (!formData.phoneNumber.trim()) {
     newErrors.phoneNumber = "Phone number is required";
   } else if (!/^\d{10}$/.test(formData.phoneNumber.trim())) {
     newErrors.phoneNumber = "Phone number must contain 10 digits";
   }
    setErrors(newErrors);

    // If there are no errors, you can proceed with form submission
    if (Object.keys(newErrors).length === 0) {
      console.log(formData); // You can handle form submission here
    }
  };

  return (
    <>
    
         <h1 className="hea">Register</h1>
   
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          marginBottom: "200px",
        }}
      >
        <form onSubmit={handleSubmit}>
          <FormControl
            style={{
              minWidth: "120px",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #ccc",
              padding: "30px",
              borderRadius: "5 px",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.5)",
            }}
          >
            <TextField
              label="First Name"
              variant="outlined"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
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
              fullWidth
              margin="normal"
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
            />
            <FormControl fullWidth margin="normal">
              <select
                onChange={handleSelectChange}
                style={{ height: "8vh" }}
                name="countryCode"
                value={formData.countryCode}
              >
                <option value="+1">+1 (USA)</option>
                <option value="+44">+44 (UK)</option>
                <option value="+91">+91 (India)</option>
                {/* Add more options as needed */}
              </select>
            </FormControl>
           
              <TextField
                type="tel"
                label="Phone Number"
                variant="outlined"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                fullWidth
                margin="normal"
                error={!!errors.phoneNumber}
                helperText={errors.phoneNumber}
              />
           
            <Button
              type="submit"
              variant="contained"
              color="primary"
              style={{ margin: 1 }}
            >
              Register
            </Button>
          </FormControl>
        </form>
      </div>
    </>
  );
}

export default Style;