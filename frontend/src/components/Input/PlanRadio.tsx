import React from "react";
import { Field } from "formik";
import UserIcon from "@/assets/user.svg?react";
import CalendarIcon from "@/assets/calendar.svg?react";

type PlanRadioProps = {
  users: string;
  duration: "Monthly" | "Annual";
  description: string;
  planName: string;
  name: "plan";
  id: string;
  value: "basic" | "professional" | "premium" | "enterprise";
};

const PlanRadio = (props: PlanRadioProps) => {
  const { users, description, duration, planName, name, id, value } = props;

  return (
    <>
        <label
          htmlFor={id}
          className="cursor-pointer block w-full bg-white rounded-2xl border-1 border-solid border-neutral-400 p-6 relative group has-[input:checked]:border-purple-700"
        >
          <Field
            type="radio"
            name={name}
            value={value}
            id={id}
            className="absolute opacity-0"
          />

          <div className="absolute top-4.5 right-4.5 border-1 border-solid border-neutral-400 w-4.5 h-4.5 rounded-full shadow-neutral-1 transition-all duration-50 ease-in-out group-has-[input:checked]:border-5 group-has-[input:checked]:border-purple-700"></div>

          <h3 className="text-base text-neutral-800 font-bold leading-[115%] mb-4">
            {planName}
          </h3>

          <p className="leading-[150%] text-[14px] text-neutral-600 font-normal line-clamp-1">
            {description}
          </p>

          <div className="mt-6 flex justify-start gap-x-3 items-center">
            <div className="flex justify-start gap-x-1 items-center py-1 pl-1 pr-1.5 rounded-2xl border-1 border-solid border-neutral-400 bg-neutral-200">
              <picture className="inline-flex">
                <UserIcon className="stroke-[#A0A3BD] group-has-[input:checked]:stroke-purple-700" />
              </picture>
              <span className="text-neutral-700 font-medium text-sm leading-[115%] group-has-[input:checked]:text-purple-700">
                <span>{users}</span>
              </span>
            </div>

            <div className="flex justify-start gap-x-1 items-center py-1 pl-1 pr-1.5 rounded-2xl border-1 border-solid border-neutral-400 bg-neutral-200">
              <picture className="inline-flex">
                <CalendarIcon className="stroke-[#A0A3BD] group-has-[input:checked]:stroke-purple-700" />
              </picture>
              <span className="text-neutral-700 font-medium text-sm leading-[115%] group-has-[input:checked]:text-purple-700">
                {duration}
              </span>
            </div>
          </div>
        </label>
    </>
  );
};

export default PlanRadio;
