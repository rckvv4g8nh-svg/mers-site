import Image from "next/image";

export default function Home() {
  return (
    <div>
      <header className="">
        <img src="logo.jfif" alt="Logo"  className="logo "/>
          <div className="">
            <a href="">Каталог</a>
          </div>
          <div className="">
            <a href="" > О нас</a>
          </div>
      </header>
      <section>
        <div className="text ">
          <h1>НЕ ВСЕ МАШИНЫ ПРОСТО ЕЗДЯТ.</h1>
          <h2>Некоторые оставляют след.</h2>
          <p>От немецкой точности Mercedes-Benz</p>
          <p>до итальянского характера Maserati.</p>
          <p>Две разные философии, объеденённые</p>
          <p>одним — любовью к автомобилям,</p>
          <p>которые не теряют своего значения </p>
          <p>со временем.</p>
          <img src="join.jfif" alt="#" />
        </div>
        <div>
          <a href="">Mercedes-Benz W124 AMG — 1993</a>
        </div>
      </section>
    </div>
  );
}
