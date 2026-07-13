import { useState } from "react";

function Welcome({ setText }) {
  const handleTextWelcome = () => {
    setText("welcome to gomycode");
  };
  return (
    <div>
      <h1>welcome</h1>
      <button onClick={handleTextWelcome}>change</button>
    </div>
  );
}

export default Welcome;
