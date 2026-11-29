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
          <h1 className="br ml-150  mt-20 ">Mercedes-Benz W126 AMG — 1988</h1>
          <h3 className="bt ml-150  ">Элегантность и мощь</h3>
          <p className="hf ">Mercedes-Benz W126 представляет собой сочетание комфорта, <br /> солидного  внешнего вида и классической немецкой инженерии. <br /> Благодаря доработкам AMG модель получила более выразительный <br /> облик и спортивные особенности, которые выделяют её среди обычных версий.</p>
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