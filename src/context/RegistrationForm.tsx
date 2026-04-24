import React, { ReactNode, createContext, useContext, useState } from "react";

type RegisterFormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
};

type RegisterContextType = {
  formData: RegisterFormData;
  setFormData: React.Dispatch<React.SetStateAction<RegisterFormData>>;
  checkLogin: (email: string, password: string) => boolean;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
};

const RegisterContext = createContext<RegisterContextType | undefined>(
  undefined
);

export const useRegisterContext = (): RegisterContextType => {
  const context = useContext(RegisterContext);
  if (!context) {
    throw new Error(
      "useRegisterContext must be used within a RegisterContextProvider"
    );
  }
  return context;
};



type UserProviderProps = {
    children : ReactNode
}




export const RegisterContextProvider = ({ children } : UserProviderProps) => {
  const [formData, setFormData] = useState<RegisterFormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
  });

   const checkLogin = (email: string, password: string): boolean => {
     return email === formData.email && password === formData.password;
   };

    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

    const login = () => {
      // Perform your authentication logic here
      setIsAuthenticated(true);
    };

    const logout = () => {
      // Perform your logout logic here
      setIsAuthenticated(false);
    };


  return (
    <RegisterContext.Provider value={{isAuthenticated, formData, setFormData, checkLogin, logout, login}}>
      {children}
    </RegisterContext.Provider>
  );
};

export default RegisterContext;
