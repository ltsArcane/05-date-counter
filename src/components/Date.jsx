function DateComponent({ count }) {
  const date = new Date();
  date.setDate(date.getDate() + count);

  let result = !count
    ? `Today is`
    : count > 0
    ? `${count} days from today is`
    : `${Math.abs(count)} days ago was`;

  return <span>{result + " " + date.toDateString()}</span>;
}

export default DateComponent;
