import "./App.css";
import Counter from "./Counter";

function App() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  const handleAdNUm = (num) => {
    alert("added to the array the number " + num);
  };

  return (
    <>
      <h1>Vite + React</h1>
      <p>I can do any thing what you want</p>
      <p>we will do it next day</p>
      <button onClick={handleClick}>click me</button>
      <button
        onClick={() => {
          alert("the button clicked 2");
        }}
      >
        click 2
      </button>
      <button onClick={() => handleAdNUm(10)}>Add 5</button>
      <Counter />
    </>
  );
}

export default App;
