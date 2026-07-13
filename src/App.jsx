import { useState } from "react";
import "./App.css";
import Description from "./components/Description";
import Price from "./components/Price";
import Name from "./components/Name";
import Image from "./components/Image";
import { Container, Card } from "react-bootstrap";
function App() {
  const firstName = "Younes";
  return (
    <>
      <Container className="mt-4">
        <Card style={{ width: "18rem" }}>
          <Card.Body>
            <Price />
            <Image />
            <Description />
          </Card.Body>
        </Card>

        <h2 className="mt-3">
          {firstName ? `Hello, ${firstName}` : "Hello, there!"}
        </h2>
      </Container>
    </>
  );
}
export default App;
