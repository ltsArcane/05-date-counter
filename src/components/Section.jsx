function Section({ label, value, step = 1, setValue }) {
  return (
    <div className="section">
      <button onClick={() => setValue((c) => c - step)}>-</button>
      <span>
        {" " + label}: {value + " "}
      </span>
      <button onClick={() => setValue((c) => c + step)}>+</button>
    </div>
  );
}

export default Section;
