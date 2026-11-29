import React, { useState } from "react";

// Функціональний компонент Image — зображення міста (елемент 9) та кнопки керування (елемент 10)
function Image({ src, alt, initialWidth }) {
  const [isVisible, setIsVisible] = useState(true);   // чи показане зображення
  const [width, setWidth] = useState(initialWidth);   // поточна ширина
  const [highlighted, setHighlighted] = useState(false); // зміна кольору по кліку

  const handleAdd = () => {
    if (!isVisible) {
      setWidth(initialWidth);
      setIsVisible(true);
    }
  };

  const handleIncrease = () => {
    if (isVisible) setWidth((w) => w + 50);
  };

  const handleDecrease = () => {
    if (isVisible && width > 50) setWidth((w) => w - 50);
  };

  const handleRemove = () => {
    setIsVisible(false);
  };

  return (
    <div>
      <div
        id="image-container"
        className={"target-element-2" + (highlighted ? " color-state-2" : "")}
        onClick={() => setHighlighted((h) => !h)}
      >
        {isVisible && (
          <a href={src} target="_blank" rel="noreferrer">
            <img src={src} alt={alt} width={width} />
          </a>
        )}
      </div>

      <div id="controls">
        <button onClick={handleAdd}>Додати</button>
        <button onClick={handleIncrease}>Збільшити</button>
        <button onClick={handleDecrease}>Зменшити</button>
        <button onClick={handleRemove}>Видалити</button>
      </div>
    </div>
  );
}

export default Image;
