import React from "react";
import { useNavigate } from "react-router";
import { validationSchema } from "@/utils/formValidation";
import { Form, Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { selectData } from "@/store/selectors";
import { setData } from "@/store/slices/formSlice";
import Input from "@/components/Input/Input";
import Button from "@/components/Button/Button";

type PersonalFormInfo = {
  fullName: string;
  email: string;
  company: string;
  address: string;
  phone: string;
};

const FormStepsPersonal = () => {
  const { fullName, email, company, address, phone } = useSelector(selectData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const initialValues: PersonalFormInfo = {
    fullName,
    email,
    company,
    address,
    phone,
  };

  return (
    <div className="">
      <h2 className="font-bold text-3xl leading-[115%] text-neutral-800 mb-8">
        Personal information
      </h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema.pick([
          "fullName",
          "email",
          "company",
          "address",
          "phone",
        ])}
        onSubmit={(values: PersonalFormInfo) => {
          dispatch(setData(values));
          localStorage.setItem("form-data", JSON.stringify(values));
          navigate("/plan");
        }}
      >
        {({ errors, touched }) => (
          <Form>
            <div className="flex flex-col gap-y-8 mb-10">
              <div className="flex justify-between items-center gap-x-4">
                <Input
                  label="Full name"
                  isRequired={true}
                  placeholder="Exp. John Carter"
                  name={"fullName"}
                  error={!!(errors.fullName && touched.fullName)}
                />
                <Input
                  label="Email"
                  isRequired={true}
                  placeholder="Enter your email"
                  name={"email"}
                  error={!!(errors.email && touched.email)}
                />
              </div>
              <div className="flex justify-between items-center gap-x-4">
                <Input
                  label="Phone number"
                  isRequired={true}
                  placeholder="(123) 000-0000"
                  name={"phone"}
                  error={!!(errors.phone && touched.phone)}
                />
                <Input
                  label="Company"
                  isRequired={false}
                  placeholder="Exp. Company"
                  name={"company"}
                  error={!!(errors.company && touched.company)}
                />
              </div>
              <Input
                label="Address"
                isRequired={true}
                placeholder="Exp. San Francisco, CA"
                name={"address"}
                error={!!(errors.address && touched.address)}
              />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[18px] text-neutral-600 font-normal leading-[115%]">
                Step 1 of 3
              </span>
              <Button
                type="submit"
                className="bg-gradient-to-b from-purple-400 to-purple-700 border-1 border-solid border-purple-300 shadow-[0_2px_5px_rgba(74,58,255,25%)] text-base text-white font-bold leading-[115%] py-4.5 px-15.5 rounded-[12px]"
              >
                Next
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default FormStepsPersonal;
