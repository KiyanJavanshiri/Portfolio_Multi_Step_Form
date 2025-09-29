import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import { validationSchema } from "@/utils/formValidation";
import { Form, Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { selectData } from "@/store/selectors";
import { setData, setStep, resetForm } from "@/store/slices/formSlice";
import Button from "@/components/Button/Button";
import CardReview from "../CardReview";
import Input from "@/components/Input/Input";
import CustomSelect from "@/components/Input/CustomSelect";

type PaymentFormInfo = {
  creditCard: {
    type: "Visa" | "MasterCard";
    number: string;
    holder: string;
    expiry: string;
    cvc: string;
  };
};

const FormStepsPayment = () => {
  const { plan, creditCard, fullName, address, email, phone } =
    useSelector(selectData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const initialValues: PaymentFormInfo = { creditCard };

  useEffect(() => {
    if (!plan || !fullName || !address || !email || !phone) {
      navigate("/plan");
    } else {
      dispatch(setStep(3));
    }
  }, [dispatch, plan, fullName, address, email, phone, navigate]);

  return (
    <div className="">
      <h2 className="font-bold text-3xl leading-[115%] text-neutral-800 mb-4">
        Payment Method
      </h2>
      <p className="font-normal text-base leading-[150%] text-neutral-600 mb-10">
        Select the method that best fits for your needs of payment.
      </p>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema.pick(["creditCard"])}
        onSubmit={(values: PaymentFormInfo) => {
          dispatch(setData(values));
          localStorage.setItem(
            "form-data",
            JSON.stringify({
              ...JSON.parse(localStorage.getItem("form-data") as string),
              ...values,
            })
          );
          alert("Operation came successfully");
          localStorage.removeItem("form-data");
          dispatch(resetForm());
          navigate("/");
        }}
      >
        {({ values, errors, touched }) => (
          <>
            <CardReview
              creditCard={{
                type: !errors.creditCard?.type
                  ? values.creditCard.type
                  : undefined,
                number: !errors.creditCard?.number
                  ? values.creditCard.number
                  : undefined,
                holder: !errors.creditCard?.holder
                  ? values.creditCard.holder
                  : undefined,
                expiry: !errors.creditCard?.expiry
                  ? values.creditCard.expiry
                  : undefined,
                cvc: !errors.creditCard?.cvc
                  ? values.creditCard.cvc
                  : undefined,
              }}
            />
            <Form>
              <div className="flex flex-col gap-y-8 mb-10">
                <CustomSelect
                  label="Card Type"
                  options={[
                    {
                      label: "Visa",
                      value: "Visa",
                    },
                    {
                      label: "MasterCard",
                      value: "MasterCard",
                    },
                  ]}
                  name="creditCard.type"
                  placeholder="Choose your card type"
                  isRequired={true}
                />
                <div className="flex justify-between items-center gap-x-4">
                  <Input
                    name="creditCard.holder"
                    placeholder="Enter holder name"
                    label="Card Holder Name"
                    isRequired={true}
                    error={
                      !!(
                        errors.creditCard?.holder && touched.creditCard?.holder
                      )
                    }
                  />
                  <Input
                    name="creditCard.number"
                    placeholder="Enter card number"
                    label="Card Number"
                    isRequired={true}
                    error={
                      !!(
                        errors.creditCard?.number && touched.creditCard?.number
                      )
                    }
                  />
                </div>
                <div className="flex justify-between items-center gap-x-4">
                  <Input
                    name="creditCard.expiry"
                    placeholder="MM/YY"
                    label="Exp"
                    isRequired={true}
                    error={
                      !!(
                        errors.creditCard?.expiry && touched.creditCard?.expiry
                      )
                    }
                  />
                  <Input
                    name="creditCard.cvc"
                    placeholder="123"
                    label="CVC"
                    isRequired={true}
                    error={
                      !!(errors.creditCard?.cvc && touched.creditCard?.cvc)
                    }
                  />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[18px] text-neutral-600 font-normal leading-[115%]">
                  Step 3 of 3
                </span>
                <div className="flex justify-center items-center gap-x-6">
                  <Button
                    className="border-1 border-solid border-neutral-400 shadow-[0_2px_5px_rgba(74,58,255,25%)] text-base text-neutral-800 font-bold leading-[115%] py-4.5 px-15.5 rounded-[12px]"
                    onClick={() => {
                      navigate("/plan");
                      dispatch(setStep(2));
                    }}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="bg-gradient-to-b from-purple-400 to-purple-700 border-1 border-solid border-purple-300 shadow-[0_2px_5px_rgba(74,58,255,25%)] text-base text-white font-bold leading-[115%] py-4.5 px-15.5 rounded-[12px]"
                  >
                    Pay
                  </Button>
                </div>
              </div>
            </Form>
          </>
        )}
      </Formik>
    </div>
  );
};

export default FormStepsPayment;
