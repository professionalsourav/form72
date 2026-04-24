import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './Home';
import Login from './Login';
import MainComponent from './MainComponent';
import Register from './Register';
import Style from './Style';
import Rawstyling from './cst/Rawstyling';
import Rawstylingtwo from './cst/Rawstylingtwo';
import Rawstylingthree from './cst/Rawstylingthree';
import Rsfour from './cst/Rsfour';
import Rawstylingflexbox from './cst/Rawstylingflexbox';
import Rawstylingsix from './cst/Rawstylingsix';
import Rawstylingmedia from './cst/Rawstylingmedia';
import Rawstylinghover from './cst/Rawstylinghover';
import Forgot from './Forgot';
import Dashabout from './dashboard/pages/Dashabout';
import Dashbank from './dashboard/pages/Dashbank';
import Dashpersonal from './dashboard/pages/Dashpersonal';
import Dashprint from './dashboard/pages/Dashprint';
import Privateroute from './PrivateRoute/Privateroute';
import { useRegisterContext } from './context/RegistrationForm';


function App() {

   const handleLogin = (userData: { email: string; password: string }) => {
     console.log("Logging in with:", userData);
   };

    const [showLogin, setShowLogin] = useState<boolean>(true);
   

     const handleReg = (userdata: {
       firstName: string;
       lastName: string;
       email: string;
       password: string;
       confirmPassword: string;
       phoneNumber: string;
     
     }) => {
       console.log("Sign up in with:", userdata);
     };


      const { formData, isAuthenticated } = useRegisterContext();

      const handleShowing = () => {
        setShowLogin(!showLogin);
      };


      const PrivateRoute: React.FC<{ element: React.ReactNode }> = ({
        element,
      }) => {
       

        return formData.email && formData.password ? (
          <Route element={element} />
        ) : (
          <Navigate to="/login" />
        );
      };


       const savedUserData = localStorage.getItem("formData");
      
  return (
    <>
      <Routes>
        <Route
          path="/home"
          element={isAuthenticated ? <Home /> : <Navigate to="/login" />}
        />
        <Route path="/" element={<MainComponent />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register onRegister={handleReg} />} />
        <Route path="/style" element={<Style />} />
        <Route path="/raw" element={<Rawstyling />} />
        <Route path="/two" element={<Rawstylingtwo />} />
        <Route path="/three" element={<Rawstylingthree />} />
        <Route path="/four" element={<Rsfour />} />
        <Route path="/five" element={<Rawstylingflexbox />} />
        <Route path="/six" element={<Rawstylingsix />} />
        <Route path="/seven" element={<Rawstylingmedia />} />
        <Route path="/eight" element={<Rawstylinghover />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route
          path="/home/about"
          element={isAuthenticated ? <Dashabout /> : <Navigate to="/login" />}
        />
        <Route
          path="/home/bank"
          element={isAuthenticated ? <Dashbank /> : <Navigate to="/login" />}
        />
        <Route
          path="/home/personal"
          element={
            isAuthenticated ? <Dashpersonal /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/home/print"
          element={isAuthenticated ? <Dashprint /> : <Navigate to="/login" />}
        />
      </Routes>
    </>
  );
};



export default App;
