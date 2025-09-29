import * as Yup from "yup";

export const validationSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(2, "Your name should have at least 2 symbols")
    .max(20, "Your name have many symbols")
    .required("This field is required"),
  email: Yup.string()
    .min(2, "Your email should have at least 2 symbols")
    .max(30, "Your email have many symbols")
    .matches(/^[^@\s]+@[^@\s]+\.[^@\s]+$/, "Please add valid email")
    .required("This field is required"),
  phone: Yup.string()
    .matches(/^\+?\d{2,30}$/, "Please enter a valid phone number")
    .required("This field is required"),
  company: Yup.string().min(
    2,
    "Your company name should have at least 2 symbols"
  ),
  address: Yup.string()
    .min(2, "Your address should have at least 2 symbols")
    .max(40, "Your address have many symbols")
    .required("This field is required"),
  plan: Yup.string().required("You should choose your desire plan"),
  creditCard: Yup.object({
    type: Yup.string().required("You should choose card type"),
    number: Yup.string()
      .transform((value) => value.replace(/\s+/g, ""))
      .matches(/[0-9]/, "Must be only digits")
      .min(16, "Must be exactly 16 digits")
      .max(16, "Must be exactly 16 digits")
      .required("This field is required"),
    holder: Yup.string()
      .max(30, "too many symbols")
      .required("This field is required"),
    expiry: Yup.string()
      .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, "Add MM/YY expiry format")
      .required("This field is required"),
    cvc: Yup.string()
      .matches(/^[0-9]{3}$/, "Must be only digits")
      .min(3, "Must be exactly 3 digits")
      .max(3, "Must be exactly 3 digits")
      .required("This field is required"),
  }),
});
