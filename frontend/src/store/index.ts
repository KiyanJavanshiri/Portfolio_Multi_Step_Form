import { configureStore } from "@reduxjs/toolkit";
import formSlice from "./slices/formSlice.ts";

export const store = configureStore({
  reducer: {
    form: formSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
