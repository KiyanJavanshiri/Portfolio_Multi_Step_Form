import React, { Fragment } from "react";
import { useSelector } from "react-redux";
import { selectStep } from "@/store/selectors";
import CheckedCircleIcon from "@/assets/checked-circle.svg?react";

const FormProgressBar = () => {
  const steps = [
    {
      id: 1,
      title: "Personal Info",
    },
    {
      id: 2,
      title: "Plan type",
    },
    {
      id: 3,
      title: "Payment",
    },
  ];
  const currentStep = useSelector(selectStep);
  return (
    <div className="p-6 rounded-2xl bg-purple-100 mb-6">
      <div className="flex justify-between items-center gap-x-4">
        {steps.map((step, i, arr) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;
          return (
            <Fragment key={i}>
              <div className="flex justify-between items-center">
                <div className="flex justify-center items-center gap-x-2">
                  <div
                    className={`flex justify-center items-center h-[31px] w-[31px] rounded-[8px] bg-neutral-400 text-center border-1 border-solid border-neutral-200 ${
                      isActive
                        ? "bg-gradient-to-b from-purple-400 to-purple-700 border-purple-300 shadow-[0_2px_5px_rgba(74,58,255,25%)]"
                        : ""
                    } ${isCompleted ? "bg-white" : ""}`}
                  >
                    {isCompleted ? (
                      <CheckedCircleIcon />
                    ) : (
                      <span
                        className={`font-bold text-[14px] text-neutral-700 leading-[115%] ${
                          isActive ? "text-white" : ""
                        }`}
                      >
                        {step.id}
                      </span>
                    )}
                  </div>
                  <span
                    className={`font-bold text-base leading-[115%] text-neutral-500 ${
                      isActive ? "text-purple-700" : ""
                    } ${isCompleted ? "text-neutral-800" : ""}`}
                  >
                    {step.title}
                  </span>
                </div>
              </div>
              {step.id !== arr.length && (
                <div
                  className={`h-1 flex-1 rounded-[2px] bg-neutral-400 ${
                    isCompleted ? "bg-purple-700" : ""
                  }`}
                ></div>
              )}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default FormProgressBar;
