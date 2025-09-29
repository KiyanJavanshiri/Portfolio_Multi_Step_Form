import React from "react";
import { Field, ErrorMessage } from "formik";

type InputProps = {
  placeholder?: string;
  type?: string;
  name: string;
  label: string;
  isRequired?: boolean;
  error: boolean;
};

const Input = (props: InputProps) => {
  const {
    placeholder = " ",
    type = "text",
    name,
    label,
    isRequired,
    error,
  } = props;

  return (
    <fieldset className="w-full relative">
      <label className="block font-medium text-[14px] text-neutral-800 leading-[115%] mb-3">
        {label}
        {isRequired && <span className="text-[#FF0004]">*</span>}
      </label>
      <Field
        name={name}
        type={type}
        placeholder={placeholder}
        className={`w-full font-normal text-[14px] text-neutral-800 leading-[115%] rounded-[14px] p-4 border-1 border-solid border-neutral-400 shadow-neutral-1 placeholder:text-neutral-500 ${
          error ? "border-[#FF0004]" : ""
        }`}
      />
      <ErrorMessage
        name={name}
        component={"p"}
        className="absolute left-0 -bottom-5 font-normal text-sm text-[#FF0004] leading-[115%] pl-1"
      />
    </fieldset>
  );
};

export default Input;
