const Counter = () => {
  const counterStyle = {
    border: "2px solid salmon",
  };

  const [count, setCount] = useState(0);
  return (
    <>
      <div style={counterStyle}>
        <h2>this is the counter component</h2>
        <h3>Count: ${count}</h3>
        <button>Add</button>
      </div>
    </>
  );
};
export default Counter;
