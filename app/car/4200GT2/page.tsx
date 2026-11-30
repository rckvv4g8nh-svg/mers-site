export default function CarPage() {
  return (
    <div className="xx">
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
          <h1 className="br ml-150  mt-20">Maserati Coupe 4200 GT — 2002</h1>
          <h3 className="bt ml-150 ">Итальянский характер</h3>
          <p className="hf ">Maserati Coupe 4200 GT — спортивное купе, в котором сочетаются <br /> выразительный итальянский дизайн и мощный двигатель V8. <br />Длинный капот, плавные линии кузова и узнаваемая передняя часть<br /> создают образ автомобиля, который не теряет привлекательности со временем.</p>
          <p className="gg mt-5">Характеристики:</p>
          <p className="gg">Год выпуска: 2002</p>
          <p className="gg">Кузов: Купе</p>
          <p className="gg">Двигатель: 4.2 л V8</p>
          <p className="gg">Мощность: 390 л.с.</p>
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