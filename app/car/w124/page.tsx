export default function CarPage() {
  return (
    <div>
      <header className="p-3">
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
        <div>
            <h1 className="br ml-150  mt-20">Mercedes-Benz W124 AMG — 1993</h1>
            <h3 className="bt ml-150  ">Немецкая классика</h3>
            <p className="hf ">Mercedes-Benz W124 — один из самых узнаваемых автомобилей своего поколения. <br /> Его строгий дизайн, продуманная конструкция и комфорт сделали модель популярной. <br />В исполнении AMG автомобиль приобретает более спортивный характер, сохраняя <br /> классический стиль Mercedes-Benz.</p>
            <p>Характеристики:</p>
            <p>Год выпуска:</p>
            <p>Кузов:</p>
            <p>Двигатель:</p>
            <p>Мощность:</p>
        </div>
      </section>
    </div>
  );
}