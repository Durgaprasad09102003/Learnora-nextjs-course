"use client";
import { useState } from "react";
const cities = [
  ["Hyderabad", 17.38, 78.48],
  ["London", 51.5, -0.13],
  ["Tokyo", 35.68, 139.69],
];
export default function Weather() {
  const [text, set] = useState("Select a city");
  async function load(i: number) {
    const [name, lat, lon] = cities[i];
    set("Loading…");
    try {
      const r = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=" +
          lat +
          "&longitude=" +
          lon +
          "&current=temperature_2m",
        { signal: AbortSignal.timeout(3500) },
      );
      const temp = (await r.json()).current.temperature_2m;
      if (typeof temp !== "number") throw Error();
      set(name + " · " + temp + " °C · Open-Meteo");
    } catch {
      set(name + " · " + [29, 15, 20][i] + " °C · Sample data");
    }
  }
  return (
    <>
      <h1>Weather</h1>
      {cities.map(([city], i) => (
        <button key={city} onClick={() => load(i)}>
          {city}
        </button>
      ))}
      <h2 role="status">{text}</h2>
      <a href="https://open-meteo.com/">Weather data by Open-Meteo</a>
    </>
  );
}
