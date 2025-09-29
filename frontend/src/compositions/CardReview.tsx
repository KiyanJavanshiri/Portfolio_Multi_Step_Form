import React from "react";
import VisaIcon from "@/assets/visa.svg?react";
import MasterCardIcon from "@/assets/mastercard.svg?react";

type CardReviewProps = {
  creditCard: {
    type?: "Visa" | "MasterCard";
    number?: string;
    holder?: string;
    expiry?: string;
    cvc?: string;
  };
};

const CardReview = (props: CardReviewProps) => {
  const {
    creditCard: { type, number, holder, expiry, cvc },
  } = props;
  console.log("props: ", props);
  return (
    <div className="mx-10 mb-8 p-10 rounded-2xl bg-[url('/card-bg.jpg')] bg-no-repeat bg-cover">
      <div>
        <h3 className="font-semibold uppercase text-[18px] text-white leading-[115%] mb-14">
          {type}
        </h3>
        <span className="block font-medium text-[18px] text-white leading-[115%]">
          {number
            ? number.replace(/\s/, "").replace(/(\d{4})(?=\d)/g, "$1 ")
            : "0000 0000 0000 0000"}
        </span>
        <div className="mt-10 flex justify-between items-center">
          <div className="flex justify-center items-start gap-x-12">
            <div>
              <h4 className="mb-1 font-medium text-[16px] text-white leading-[115%]">
                Card Holder Name
              </h4>
              <span className="block max-w-[140px] truncate font-normal text-[14px] text-white leading-[115%]">
                {holder ? holder : "unknown"}
              </span>
            </div>
            <div>
              <h4 className="mb-1 font-medium text-[16px] text-white leading-[115%]">
                Expiry
              </h4>
              <span className="font-normal text-[14px] text-white leading-[115%]">
                {expiry ? expiry : "MM/YY"}
              </span>
            </div>
            <div>
              <h4 className="mb-1 font-medium text-[16px] text-white leading-[115%]">
                CVC
              </h4>
              <span className="font-normal text-[14px] text-white leading-[115%]">
                {cvc ? cvc : "***"}
              </span>
            </div>
          </div>
          <picture className="w-10 h-10">
            {type === "Visa" ? (
              <VisaIcon className="fill-neutral-300" />
            ) : (
              <MasterCardIcon className="fill-neutral-300" />
            )}
          </picture>
        </div>
      </div>
    </div>
  );
};
export default CardReview;
