"use client";
import { useState } from "react";

export default function Home() {
  const [counter, setCounter] = useState(0);

  const add = ()=> {
    setCounter(counter+1)
  }

  const subtract = ()=> {
    setCounter(counter-1)
  }
  return (
    <div className="max-w-4xl mx-auto flex flex-col items-center p-6 rounded-xl shadow-lg gap-4">
      <p className="text-3xl font-bold">My Counter App</p>
      <div className="flex  justify-center gap-4">
        <p className="w-[200] p-3 text-center bg-blue-200 text-3xl font-bold rounded-xl shadow-lg">
          {counter}
        </p>
        <button onClick={add} className="w-[100] text-3xl font-bold bg-blue-200 p-2 rounded-xl shadow-lg">
          +
        </button>
        <button onClick={subtract} className="w-[100] text-3xl font-bold bg-blue-200 p-2 rounded-xl shadow-lg">
          -
        </button>
      </div>
    </div>
  );
}
