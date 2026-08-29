import React from "react";

export default function Loading({ text = "Predicting salary..." }) {
  return (
    <div className="loading">
      <span className="spinner" />
      {text}
    </div>
  );
}