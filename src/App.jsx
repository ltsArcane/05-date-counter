// App.jsx or ParentComponent.jsx
import { useState } from "react";
import Section from "./components/Section";
import DateComponent from "./components/Date";

export default function App() {
  const [step, setSecAValue] = useState(1);
  const [count, setSecBValue] = useState(0);

  return (
    <>
      <Section label="Step" value={step} setValue={setSecAValue} />
      <Section label="Count" step={step} value={count} setValue={setSecBValue} />
      <DateComponent count={count} />
    </>
  );
}
