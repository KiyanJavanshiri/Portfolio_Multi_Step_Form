import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type FormDataType = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  plan: "basic" | "professional" | "premium" | "enterprise";
  creditCard: {
    type: "Visa" | "MasterCard";
    number: string;
    holder: string;
    expiry: string;
    cvc: string;
  };
};

type FormInitialState = {
  step: number;
  data: FormDataType;
};

const storedData = (() => {
  const data = localStorage.getItem("form-data");
  if (data) {
    return JSON.parse(data);
  }
  return {};
})();

const initialState: FormInitialState = {
  step: 1,
  data: {
    fullName: storedData.fullName || "",
    email: storedData.email || "",
    phone: storedData.phone || "",
    company: storedData.company || "",
    address: storedData.address || "",
    plan: storedData.plan || "basic",
    creditCard: storedData.creditCard || {
      type: "Visa",
      number: "",
      holder: "",
      expiry: "",
      cvc: "",
    },
  },
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    setData: (state, { payload }: PayloadAction<Partial<FormDataType>>) => {
      state.data = { ...state.data, ...payload };
      console.log("data after update:", state.data);
    },
    setStep: (state, { payload }: PayloadAction<number>) => {
      state.step = payload;
    },
    resetForm: (state) => {
      state.data = {
        fullName: "",
        email: "",
        phone: "",
        company: "",
        address: "",
        plan: "",
        creditCard: {
          type: "Visa",
          number: "",
          holder: "",
          expiry: "",
          cvc: "",
        },
      };
      state.step = 1;
    },
  },
});

export const { setData, setStep, resetForm } = formSlice.actions;

export default formSlice.reducer;
