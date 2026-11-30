export default function AboutPage() {
    return(
        <div className="oo">
            <header className=" bg-black/80 p-3  ">
                <div className="  space-x-4  mt-10 ml-430 text-gray-500">
                <a href="" className="">О нас</a>  
                <a href="">Каталог</a>  
                <a href="/register">Регистрация</a>
                <a href="/login">Вход</a>
                <a href="/account">Профиль</a>
                </div>
                <img src="logo.jfif" alt="Logo"  className="logo mt-[-55] "/>
            </header>
            <div className=" ">
                <h1 className="dd ml-50 mt-50 ">LEGACY <br />/DRIVE</h1>
                <h2 className="ll ml-50 ">AUTOMOTIVE CULYURE</h2>
                <p className=" ml-160 mt-[-150] p-3">LEGACY / DRIVE — это сайт, посвящённый автомобилям,<br /> которые стали частью автомобильной истории. <br /> Мы собрали модели Mercedes-Benz AMG и Maserati, сочетающие в себе стиль,<br /> мощность, характер и индивидуальность.</p>
                <p className="ml-160 p-3">Наша цель — показать, что автомобиль может быть не  просто средством <br /> передвижения, а настоящим произведением инженерного искусства. <br /> Каждая модель имеет свою историю, особенности дизайна и технические <br /> характеристики, которые делают её уникальной.</p>
                <p className="ml-160 p-3">В каталоге представлены классические Mercedes-Benz <br /> в исполнении AMG и Maserati Coupe начала 2000-х годов. <br /> Эти автомобили объединяют в себе разные подходы к <br /> созданию машин: немецкую точность и итальянский стиль.</p>
                <p className="ml-160 p-3">LEGACY / DRIVE — для тех, кто ценит историю, дизайн и характер автомобилей.</p>
            </div>
            <div className="mt-20 ml-30 ">
                <h1 className="ff ml-100">01</h1>
                <p className="vv ml-97">История</p>
                <p className="qq ml-130 mt-[-70]">Легендарное прошлое <br /> автомобильных брендов.</p>
                <h1 className="ff ml-200 mt-[-70]">02</h1>
                <p className="vv ml-199">Дизайн</p>
                <p className="qq ml-230 mt-[-70]">Иконический стиль, <br /> не теряющий актуальность.</p>
                <h1 className="ff ml-300 mt-[-70]">03</h1>
                <p className="vv ml-298">Характер</p>
                <p className="qq ml-330 mt-[-65]">Настоящий драйв <br /> в каждой детали.</p>
            </div>
        <footer className="">
            <div>
            <p className="bg-black/80 text-gray-500 mx-50 mt-90">&copy; 2026 LEGACY / DRIVE Автомобили, которые говорят сами за себя</p>
            </div>
        </footer>
        </div>
    );
}