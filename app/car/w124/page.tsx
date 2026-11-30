export default function CarPage() {
  return (
    <div className="pp">
      <header className="p-3 ">
        <div className="   space-x-4  mt-10 ml-430 text-gray-500">
          <a href="" className="">О нас</a>  
          <a href="">Каталог</a>  
          <a href="/register">Регистрация</a>
          <a href="/login">Вход</a>
          <a href="/account">Профиль</a>
        </div>
        <img src="logo.jfif" alt="Logo"  className="logo mt-[-55] "/>
      </header>
      <section>
        <div className="cc">
            <h1 className="br ml-150  mt-20">Mercedes-Benz W124 AMG — 1993</h1>
            <h3 className="bt ml-150  ">Немецкая классика</h3>
            <p className="hf ">Mercedes-Benz W124 — один из самых узнаваемых автомобилей своего поколения. <br /> Его строгий дизайн, продуманная конструкция и комфорт сделали модель популярной. <br />В исполнении AMG автомобиль приобретает более спортивный характер, сохраняя <br /> классический стиль Mercedes-Benz.</p>
            <p className="gg mt-5">Характеристики:</p>
            <p className="gg">Год выпуска: 1993</p>
            <p className="gg">Кузов: Седан</p>
            <p className="gg">Двигатель: 5.0 л V8</p>
            <p className="gg">Мощность: 320 л.с.</p>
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