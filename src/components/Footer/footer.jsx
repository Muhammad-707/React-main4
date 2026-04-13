import i1 from "../../assets/Vector1.png"
import i3 from "../../assets/Лого.png"
import i4 from "../../assets/Icon marker white.png"
import i67 from "../../assets/Icon mail.png"
import i68 from "../../assets/whatsapp.png"
import i69 from "../../assets/Frame 92.png"


export default function Footer() {
  return (
    <footer>
        <div className="main17 bg-[linear-gradient(190deg,#290C4F,#3D186D,#5D26A9,#8436E8)] text-white">
        <div className="max-w-[1140px] mx-auto px-4 pt-10 pb-10">
          <div className="flex flex-wrap justify-between items-center lg:gap-0 gap-5">
            <div>
              <div className="flex items-center gap-2">
                <img src={i1} alt="" />
                <h2 className="text-[15px] font-semibold">+7 (495) 320-93-80</h2>
              </div>
              <p className="text-[#A890FF]">Бесплатный звонок в РФ</p>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <img src={i67} alt="" />
                <h2 className="text-[15px] font-semibold">Info@rocket.ru</h2>
              </div>
              <p className="text-[#A890FF]">Обратная связь</p>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <img src={i68} alt="" />
                <h2 className="text-[15px] font-semibold">+7 (495) 320-93-80</h2>
              </div>
              <p className="text-[#A890FF]">WhatsApp для обращений</p>
            </div>
            <div className="lg:flex hidden">
              <button className="bg-[#FFCA10]  text-black w-[170px] rounded-[30px] p-[9px_10px] text-[14px] font-semibold">Отправить заявку</button>
            </div>
          </div>
          <hr className="border-[#A890FF] my-10" />
          <div className="flex justify-between lg:gap-0 gap-4">
            <div className="flex flex-col gap-3 w-[262px]">
              <p className="text-[14px] font-semibold">Слайм оптом</p>
              <p className="text-[14px] font-semibold">Наполнители для слаймов</p>
              <p className="text-[14px] font-semibold">Аквамозайка</p>
              <p className="text-[14px] font-semibold">Наборы для опытов</p>
              <p className="text-[14px] font-semibold">Наборы с эпоксидной смолой </p>
            </div>
            <div className="flex flex-col gap-3 w-[262px]">
              <p className="text-[14px] font-semibold">Предложение для оптовиков</p>
              <p className="text-[14px] font-semibold">Предложение для родительских комитетов</p>
              <p className="text-[14px] font-semibold">Предложение для большой семьи</p>
            </div>
            <div className="flex flex-col gap-3 w-[262px]">
              <p className="text-[14px] font-semibold">Новости и события компании</p>
              <p className="text-[14px] font-semibold">Доставка</p>
              <p className="text-[14px] font-semibold">Оплата</p>
              <p className="text-[14px] font-semibold">О компании</p>
            </div>
            <div className="flex flex-col gap-3 w-[262px]">
              <p className="text-[14px] font-semibold">Оптовые покупки</p>
              <p className="text-[14px] font-semibold">Покупка в розницу</p>
              <p className="text-[14px] font-semibold">Контакты</p>
            </div>
          </div>
          <hr className="border-[#A890FF] my-10" />
          <div>
            <div className="lg:flex justify-between items-center">
              <img src={i3} alt="" />
              <div className="lg:flex hidden items-center gap-3">
                <img src={i4} alt="" />
                <p className="text-[14px] font-semibold">Доставка по всей России</p>
              </div>
              <div className="lg:flex hidden items-center gap-3">
                <img src={i4} alt="" />
                <p className="text-[14px] font-semibold">Самовывоз по Москве</p>
              </div>
              <img className="lg:mt-0 mt-5" src={i69} alt="" />
            </div>
            <div className="flex flex-wrap lg:gap-20 gap-5 mt-10">
              <p className="text-[#A890FF]">© 2021 ООО «Ракета»</p>
              <p className="text-[#A890FF]">Для СМИ</p>
              <p className="text-[#A890FF]">Политика конфиденциальности</p>
              <p className="text-[#A890FF]">Карта сайта</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
