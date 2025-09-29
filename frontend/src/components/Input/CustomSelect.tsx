import React, { useState } from "react";
import { useField, ErrorMessage } from "formik";
import SelectArrow from "@/assets/chevron-down.svg?react";

type CustomSelectProps = {
  placeholder: string;
  name: string;
  options: {
    value: "Visa" | "MasterCard";
    label: string;
  }[];
  label: string;
  isRequired?: boolean;
};

const CustomSelect = ({
  placeholder,
  name,
  options,
  label,
  isRequired
}: CustomSelectProps) => {
  const [field, , helpers] = useField(name);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectOpen = () => {
    setIsOpen(!isOpen);
  };

  const handleSelectValue = (value: "Visa" | "MasterCard") => {
    helpers.setValue(value);
    handleSelectOpen();
  };

  return (
    <div className="w-[292px] relative">
      <label className="block font-medium text-[14px] text-neutral-800 leading-[115%] mb-3">
        {label}
        {isRequired && <span className="text-[#FF0004]">*</span>}
        <ErrorMessage component={"span"} name={name} className="font-normal text-sm text-[#FF0004] leading-[115%] pl-2"/>
      </label>
      <div
        className={`flex justify-between items-center gap-x-3 p-4 border-1 border-solid border-neutral-400 rounded-[14px] hover:border-purple-700 ${
          isOpen ? "border-purple-700" : ""
        }`}
        onClick={handleSelectOpen}
      >
        <span className="font-medium text-[14px] text-neutral-800 leading-[115%]">
          {field.value || placeholder}
        </span>
        <picture
          className={`inline-flex transition-transform duration-500 ease-in-out ${
            isOpen ? "-rotate-180" : "rotate-0"
          }`}
        >
          <SelectArrow className="w-5 h-5" />
        </picture>
      </div>
      {isOpen && (
        <ul className="p-2 absolute z-1 left-0 right-0 -bottom-[calc(100%-24px)] translate-y-1/2 bg-white border-1 border-solid border-neutral-400 rounded-[14px] max-h-[150px] shadow-neutral-6 overflow-y-auto">
          {options.map((option, i) => (
            <li
              className=" not-first:mt-1 p-2 rounded-[7px] transition-color duration-100 ease-in-out hover:bg-neutral-400"
              key={i}
              onClick={() => handleSelectValue(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomSelect;
