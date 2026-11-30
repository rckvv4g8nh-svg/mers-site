import Image from "next/image";

export default function Home() {
  return (
    <div className="bg p-6">
      <header className="p-3">
        <div className="   space-x-4  mt-10 ml-430 text-gray-500">
          <a href="/about" className="">О нас</a>  
          <a href="">Каталог</a>  
          <a href="/register">Регистрация</a>
          <a href="/login">Вход</a>
          <a href="/account">Профиль</a>
        </div>
        <img src="logo.jfif" alt="Logo"  className="logo mt-[-55] "/>
      </header>
      <section>
        <div>
         
        </div>
        <div className="text text-center ">
          <h1 className="text-3xl text-gray-400">НЕ ВСЕ МАШИНЫ ПРОСТО ЕЗДЯТ.</h1>
          <h2>Некоторые оставляют след. От немецкой точности Mercedes-Benz</h2>
          <p>От немецкой точности Mercedes-Benz до итальянского характера Maserati.</p>
          <p>Две разные философии, объеденённыеодним — любовью к автомобилям,</p>
          <p>которые не теряют своего значения со временем.</p>
          
        </div>
        <div className="flex mr-50 p-6 ">
          <div className="ga border  rounded-xl p-5  shadow-sm w-xl bg-black/80 ">
            <a href="/car/w124" className="ee ">Mercedes-Benz W124 AMG — 1993</a>
            <h3 className="text-gray-300">Mercedes w124</h3>
            <img src="w124.png" alt="#" className="wi pt-20"/>
          </div>
          <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl bg-black/80">
            <a href="/car/4200GT2" className="ee ">Maserati Coupe 4200 GT — 2002</a>
            <h3 className="text-gray-300">Maserati Coupe 4200 GT</h3>
            <img src="2002.jfif" alt="#" className="wi pt-20 "/>
          </div>
          <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl bg-black/80">
            <a href="/car/w126" className="ee ">Mercedes-Benz W126 AMG — 1988</a>
            <h3 className="text-gray-300">Mercedes w126</h3>
            <img src="Mercedes-Benz W126 coupe.jfif" alt="#" className="wi"/>
          </div>
        </div>
        <div className="flex mr-50">
            <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl bg-black/80">
            <a href="/car/4200GT3" className="ee ">Maserati Coupe 4200 GT — 2003</a>
            <h3 className="text-gray-300">Maserati Coupe 4200 GT</h3>
            <img src="2003.jfif" alt="#" className="wi pt-20"/>
          </div>
          <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl bg-black/80 ">
            <a href="" className="ee ">Mercedes-Benz W201 AMG — 1990</a>
            <h3 className="text-gray-300">Mercedes w201</h3>
            <img src="Mercedes W201 - 190E .jfif" alt="#" className="wi  "/>
          </div>
          <div className="ga border  rounded-xl p-5 space-y-3 shadow-sm w-xl bg-black/80 ">
            <a href="" className="ee ">Maserati Coupe 4200 GT — 2004</a>
            <h3 className="text-gray-300">Maserati Coupe 4200 GT</h3>
            <img src="2004.jfif" alt="#" className="wi pt-20"/>
          </div>
        </div>
      </section>
      <footer className="">
        <div>
          <p className="bg-black/80 text-gray-500 mx-50 mt-90">&copy; 2026 LEGACY / DRIVE Автомобили, которые говорят сами за себя</p>
        </div>
      </footer>
    </div>
  );
}
