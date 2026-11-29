import React from "react";

import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsGallery from "./components/GoodsGallery";

function App() {
  return (
    <div className="app">
      {/* ================= ЗАВДАННЯ 1 ================= */}
      <section className="task">
        <Header name="Михаць Роман Андрійович" />
        <Content />
        <Image
          src="https://localhistory.org.ua/media/images/drogobych_tekst-2-1024x767.max-1920x900.format-webp.webp"
          alt="Місто Дрогобич"
          initialWidth={400}
        />
      </section>

      <hr />

      {/* ================= ЗАВДАННЯ 2 ================= */}
      <section className="task">
        <h2>Галерея товарів</h2>
        <GoodsGallery />
      </section>
    </div>
  );
}

export default App;
