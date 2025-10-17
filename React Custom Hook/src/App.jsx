import "./App.css";
import useLocalStorage from "./hook/useLocalStorage";

function App() {
  const [Theme, setTheme] = useLocalStorage(
    "theme",
    "light"
  );
  const [count, setCount] = useLocalStorage(
    "Count",
    0
  );

  const handleClick = () => {
    if (Theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  const handleCounterClick = () => {
    setCount((prev) => {
     return parseInt(prev) + 1 
    })
  }

  return (
    <div className={`conatiner ${Theme === "dark" ? "darkTheme":"" }`}>
      <h1 className="heading">React Custom Hook</h1>
      <div className="content">
        <p className="title">Theme: {Theme}</p>
        <button className="btn" onClick={handleClick}>
          Toggle Theme
        </button>
      </div>
      <div className="content">
        <p className="title">Count: {count}</p>
        <button className="btn-counter" onClick={handleCounterClick}>
          Counter
        </button>
      </div>
    </div>
  );
}

export default App;
