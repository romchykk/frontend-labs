import React from "react";

// Функціональний компонент Header — виводить ПІБ студента (елемент 1)
function Header(props) {
  return (
    <header>
      <h2>{props.name}</h2>
    </header>
  );
}

export default Header;
