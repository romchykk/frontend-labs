import React from "react";
import GoodsCard from "./GoodsCard";

const img = (file) => `${process.env.PUBLIC_URL}/images/${file}`;

// Дані товарів (не менше 6)
const goods = [
  { id: 1, name: "Яблуко", price: 15, image: img("apple.svg") },
  { id: 2, name: "Груша", price: 20, image: img("pear.svg") },
  { id: 3, name: "Виноград", price: 45, image: img("grapes.svg") },
  { id: 4, name: "Апельсин", price: 30, image: img("orange.svg") },
  { id: 5, name: "Лимон", price: 25, image: img("lemon.svg") },
  { id: 6, name: "Черешня", price: 60, image: img("cherries.svg") },
];

function GoodsGallery() {
  return (
    <div className="gallery">
      {goods.map((item) => (
        <GoodsCard
          key={item.id}
          name={item.name}
          price={item.price}
          image={item.image}
        />
      ))}
    </div>
  );
}

export default GoodsGallery;
