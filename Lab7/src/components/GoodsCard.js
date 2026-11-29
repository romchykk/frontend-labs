import React from "react";

// Картка товару: усі дані приходять через props
function GoodsCard(props) {
  return (
    <div className="goods-card">
      <img className="goods-image" src={props.image} alt={props.name} />
      <h3 className="goods-name">{props.name}</h3>
      <p className="goods-price">Ціна: {props.price} грн</p>
    </div>
  );
}

export default GoodsCard;
