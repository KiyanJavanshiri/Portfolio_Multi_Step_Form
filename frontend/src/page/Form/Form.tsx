import React from "react";
import { Outlet } from "react-router";
import Container from "@/layout/Container";
import FormProgressBar from "@/compositions/FormProgressBar";

const Form = () => {
  return (
    <>
      <section className="py-[120px]">
        <Container>
          <div className="w-full">
            <FormProgressBar />
            <div className="border-1 border-soild border-neutral-300 rounded-4xl bg-white shadow-neutral-2 p-12">
              <Outlet />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Form;
