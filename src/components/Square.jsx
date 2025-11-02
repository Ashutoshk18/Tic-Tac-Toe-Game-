import React from "react";
const Square = ({ value, onClick, className }) => {
  return (
    <div
      className={`${className} square`}
      style={{
        height: "100px",
        width: "100px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
      onClick={onClick}
    >
      <h2>
        {value === "X" ? (
          <i className="fa-solid fa-xmark" style={{ color: "green" }}></i>
        ) : value === "O" ? (
          <i className="fa-regular fa-circle" style={{ color: "red" }}></i>
        ) : null}
      </h2>
    </div>
  );
};
export default Square;
