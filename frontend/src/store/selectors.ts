import type { RootState } from "./index.ts";

export const selectStep = (store: RootState) => store.form.step;
export const selectData = (store: RootState) => store.form.data;
