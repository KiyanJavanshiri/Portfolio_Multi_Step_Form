import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import { validationSchema } from "@/utils/formValidation";
import { Form, Formik, ErrorMessage } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { selectData } from "@/store/selectors";
import { setData, setStep } from "@/store/slices/formSlice";
import Button from "@/components/Button/Button";
import PlanRadio from "@/components/Input/PlanRadio";

type PlanFormInfo = {
  plan: "basic" | "professional" | "premium" | "enterprise";
};

const FormStepsPlan = () => {
  const { fullName, email, address, phone, plan } = useSelector(selectData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const initialValues: PlanFormInfo = {
    plan,
  };

  const plans = [
    {
      type: "basic",
      name: "Basic Plan",
      description: "Limited access to essential features",
      users: "Up to 5 users",
      duration: "Monthly",
    },
    {
      type: "professional",
      name: "Professional Plan",
      description: "All advanced features included",
      users: "Up to 25 users",
      duration: "Monthly",
    },
    {
      type: "premium",
      name: "Premium Plan",
      description: "Complete access and priority support",
      users: "Up to 100 users",
      duration: "Annual",
    },
    {
      type: "enterprise",
      name: "Enterprise Plan",
      description: "Custom solutions for large teams",
      users: "Unlimited users",
      duration: "Annual",
    },
  ];

  useEffect(() => {
    if (!fullName || !email || !address || !phone) {
      navigate("/");
    } else {
      dispatch(setStep(2));
    }
  }, [dispatch, fullName, email, address, phone, navigate]);

  return (
    <div className="">
      <h2 className="font-bold text-3xl leading-[115%] text-neutral-800 mb-4">
        Available plans
      </h2>
      <p className="font-normal text-base leading-[150%] text-neutral-600 mb-10">
        Select the plan that best fits your needs and budget.
      </p>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema.pick(["plan"])}
        onSubmit={(values: PlanFormInfo) => {
          dispatch(setData(values));
          localStorage.setItem(
            "form-data",
            JSON.stringify({
              ...JSON.parse(localStorage.getItem("form-data") as string),
              ...values,
            })
          );
          navigate("/payment");
        }}
      >
        {() => (
          <Form>
            <ErrorMessage
              name="plan"
              component={"p"}
              className="font-normal text-sm text-[#FF0004] leading-[115%] pb-1"
            />
            <div className="grid grid-cols-2 gap-4 mb-10">
              {plans.map((plan, i) => (
                <PlanRadio
                  key={i}
                  planName={plan.name}
                  description={plan.description}
                  duration={plan.duration as "Monthly" | "Annual"}
                  name="plan"
                  users={plan.users}
                  id={plan.type}
                  value={
                    plan.type as
                      | "basic"
                      | "professional"
                      | "premium"
                      | "enterprise"
                  }
                />
              ))}
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[18px] text-neutral-600 font-normal leading-[115%]">
                Step 2 of 3
              </span>
              <div className="flex justify-center items-center gap-x-6">
                <Button
                  className="border-1 border-solid border-neutral-400 shadow-[0_2px_5px_rgba(74,58,255,25%)] text-base text-neutral-800 font-bold leading-[115%] py-4.5 px-15.5 rounded-[12px]"
                  onClick={() => {
                    navigate("/");
                    dispatch(setStep(1));
                  }}
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  className="bg-gradient-to-b from-purple-400 to-purple-700 border-1 border-solid border-purple-300 shadow-[0_2px_5px_rgba(74,58,255,25%)] text-base text-white font-bold leading-[115%] py-4.5 px-15.5 rounded-[12px]"
                >
                  Next
                </Button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default FormStepsPlan;
