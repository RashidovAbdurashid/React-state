import "./App.css";
import RandomNumber from "./components/RandomNumber";

function App() {
  return (
    <div>
      <RandomNumber maxValue={100} />
    </div>
  );
}

export default App;
