import React from "react";
import "./Label.css";

const Input = (props) => {
  return (
    <div className="InputHolder">
      <label className={props.className}>{props.text}</label>
      <input
        placeholder={props.placeholder}
        type={props.text}
        className={props.className}
      />
    </div>
  );
};

export default Input;
