import { configureStore, createSlice } from "@reduxjs/toolkit";
import { createStore } from "zustand";
const basket = createSlice({
  name: "cart",
  initialState: 0,
  reducers: { add: (n) => n + 1, remove: (n) => Math.max(0, n - 1) },
});
export const { add, remove } = basket.actions;
export const makeRedux = () => configureStore({ reducer: basket.reducer });
export const makeZustand = () =>
  createStore<{ count: number; adjust: (n: number) => void }>((set) => ({
    count: 0,
    adjust: (n) => set((s) => ({ count: Math.max(0, s.count + n) })),
  }));
