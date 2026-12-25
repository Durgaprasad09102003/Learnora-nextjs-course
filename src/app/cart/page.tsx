"use client";
import { useState } from "react";
import { Provider, useSelector, useDispatch } from "react-redux";
import { useStore } from "zustand";
import { makeRedux, makeZustand, add, remove } from "@/store/basket";
function Redux() {
  const count = useSelector((n: number) => n),
    dispatch = useDispatch();
  return (
    <div>
      Redux · Field kit × {count}
      <button onClick={() => dispatch(add())}>Add</button>
      <button onClick={() => dispatch(remove())}>Remove</button>
    </div>
  );
}
export default function Carts() {
  const [redux] = useState(makeRedux),
    [store] = useState(makeZustand),
    { count, adjust } = useStore(store);
  return (
    <>
      <h1>Independent carts</h1>
      <Provider store={redux}>
        <Redux />
      </Provider>
      <div>
        Zustand · Field kit × {count}
        <button onClick={() => adjust(1)}>Add</button>
        <button onClick={() => adjust(-1)}>Remove</button>
      </div>
    </>
  );
}
