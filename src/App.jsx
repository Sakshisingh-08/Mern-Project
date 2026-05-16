import React, { useState } from "react";
import Button from "./component/button";
const App = () => {
  const [bgColor, setbgColor] = useState("white");

  return (
    <div
      className="h-screen w-full flex items-center justify-center"
      style={{ backgroundColor: bgColor }}
    >
      <Button
      text="red"
      color="red" 
      onClick={() => setbgColor("red")}/>
      <Button
      text="blue"
      color="blue" 
      onClick={() => setbgColor("blue")}/>
      <Button text="orange"
      color="Orange"
      onClick={() => setbgColor("Orange")}/>
      <Button text="yellow"
      color="yellow"
      onClick={() => setbgColor("Yellow")} />
      <Button
      color="black"
      onClick={()=> setbgColor("black")}/>

    </div>
  );
};

export default App;