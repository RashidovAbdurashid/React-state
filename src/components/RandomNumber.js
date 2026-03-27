import { useState } from "react";

function RandomNumber() {
  const [randomNum, setRandomNum] = useState(0);

  const handlPlus = () => {
    setRandomNum((num) => num + 1000);
  };

  const handlMinus = () => {
    setRandomNum((num) => num - 100);
  };

  return (
    <>
      <h1 className="h1">{randomNum}</h1>

      <button className="button" onClick={handlPlus}>
        Plus 1000
      </button>

      <button className="minbutton" onClick={handlMinus}>
        Minus 100
      </button>
    </>
  );
}

export default RandomNumber;
