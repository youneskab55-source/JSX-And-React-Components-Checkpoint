import React, { Component } from "react";
import product from "./Product";
export default function Image() {
  return (
    <p>
      <img src={product.image} alt={product.name} />
    </p>
  );
}
