import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RegisterFormState {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
}

const initialState: RegisterFormState = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  phoneNumber: "",

};

const formDataSlice = createSlice({
  name: "formData",
  initialState,
  reducers: {
    updateFormData(state, action: PayloadAction<Partial<RegisterFormState>>) {
      return {
        ...state,
        ...action.payload,
      };
    },
    resetFormData(state) {
      return initialState;
    },
  },
});

export const { updateFormData, resetFormData } = formDataSlice.actions;
export default formDataSlice.reducer;
