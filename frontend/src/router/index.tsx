import { Routes, Route } from "react-router";
import Form from "@/page/Form/Form";
import FormStepsPersonal from "@/compositions/FormSteps/FormStepsPersonal";
import FormStepsPlan from "@/compositions/FormSteps/FormStepsPlan";
import FormStepsPayment from "@/compositions/FormSteps/FormStepsPayment";

export default () => {
  return (
    <Routes>
      <Route path="/" element={<Form />}>
        <Route index element={<FormStepsPersonal />} />
        <Route path="plan" element={<FormStepsPlan />} />
        <Route path="payment" element={<FormStepsPayment />} />
      </Route>
    </Routes>
  );
};
