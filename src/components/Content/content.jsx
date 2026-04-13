import Button from "../button"
import Select from "../select"
import Com1 from "../com(1)"
import Com2 from "../com(2)"
import Com3 from "../com(3)"
import Com4 from "../com(4)"
import Com5 from "../com(5)"
import Com6 from "../com(6)"

import i6 from "../../assets/смола 3 2.png"
import i7 from "../../assets/рука 1.png"
import i8 from "../../assets/смола 1 1.png"
import i9 from "../../assets/Slider1.png"
import i10 from "../../assets/Slider.png"
import i11 from "../../assets/Rectangle 40121.png"
import i12 from "../../assets/Rectangle 401.png"
import i13 from "../../assets/Rectangle 401234.png"
import i14 from "../../assets/Vector2.png"
import i15 from "../../assets/Vector3.png"
import i16 from "../../assets/лого БОМБА СЛАЙМ.png"
import i17 from "../../assets/Logo supplements1.png"
import i18 from "../../assets/Logo supplements2.png"
import i19 from "../../assets/Logo supplements.png"
import i20 from "../../assets/Yelow.png"
import i24 from "../../assets/Rectangle 81.png"
import i25 from "../../assets/Rectangle 82.png"
import i26 from "../../assets/Rectangle 83.png"
import i27 from "../../assets/Rectangle 84.png"
import i28 from "../../assets/Group11.png"
import i29 from "../../assets/Rectangle 85.png"
import i30 from "../../assets/Rectangle 86.png"
import i31 from "../../assets/Rectangle 87.png"
import i32 from "../../assets/Rectangle 88.png"
import i33 from "../../assets/Rectangle 8111.png"
import i34 from "../../assets/Rectangle 812.png"
import i35 from "../../assets/Rectangle 813.png"
import i36 from "../../assets/Rectangle 814.png"
import i37 from "../../assets/Rectangle 815.png"
import i38 from "../../assets/Rectangle 816.png"
import i39 from "../../assets/Rectangle 817.png"
import i40 from "../../assets/Rectangle 818.png"
import i41 from "../../assets/БАННЕР ДОСТАВКА+А 1.png"
import i42 from "../../assets/Rectangle 89.png"
import i43 from "../../assets/Rectangle 811.png"
import i44 from "../../assets/Rectangle 822.png"
import i45 from "../../assets/Rectangle 833.png"
import i46 from "../../assets/Rectangle 3.png"
import i47 from "../../assets/1+ 1.png"
import i48 from "../../assets/Yelow2.png"
import i49 from "../../assets/Frame 1705.png"
import i50 from "../../assets/Vector4.png"
import i51 from "../../assets/Vector5.png"
import i52 from "../../assets/Vector6.png"
import i53 from "../../assets/Vector7.png"
import i54 from "../../assets/Rectangle 10.png"
import i55 from "../../assets/Frame 1709.png"
import i56 from "../../assets/Ellipse 61.png"
import i57 from "../../assets/Ellipse 62.png"
import i58 from "../../assets/Ellipse 6.png"
import i59 from "../../assets/Vector7 (2).png"
import i60 from "../../assets/Vector8.png"
import i61 from "../../assets/Rectangle 16.png"
import i62 from "../../assets/Rectangle 17.png"
import i63 from "../../assets/Rectangle 18.png"
import i64 from "../../assets/Rectangle 19.png"
import i65 from "../../assets/Frame 1777.png"
import i66 from "../../assets/Frame 1768.png"


export default function Content() {
  return (
    <>
    <div className="main">
            <div className="lg:flex hidden items-center justify-between max-w-[1140px] mx-auto px-4 m-[20px_0]">
              <Select p="Слаймы оптом" />
              <Select p="Наполнители для слаймов" />
              <Select p="Аквамозаика" />
              <Select p="Наборы для опытов" />
              <Select p="Наборы с эпоксидной смолой" />
              <Button p="В розницу" />
            </div>
            <div className="max-w-[1140px] mx-auto px-4 bg bg-black text-white lg:flex hidden rounded-2xl">
              <img className="absolute top-87 left-40 lg:flex hidden" src={i9} alt="" />
              <img className="absolute top-87 left-325 z-1 lg:flex hidden" src={i10} alt="" />
              <div className="pl-7 pt-26 flex flex-col gap-5">
                <div>
                  <h1 className="text-[55px] font-extrabold z-2 bg-[#0BB200] p-[0_20px] absolute top-60 left-56 rounded-[10px]">Эпоксидная </h1>
                  <h1 className="text-[55px] font-extrabold z-2">смола для <br /> творчества</h1>
                </div>
                <Button p="Подробнее" />
              </div>
              <img className="w-[758px] h-[378px] rounded-2xl" src={i8} alt="" />
              <img className="absolute left-190" src={i6} alt="" />
              <img className="absolute left-[1165px] top-[313px] rounded-2xl" src={i7} alt="" />
            </div>
    
            <div style={{ backgroundImage: `url(${i41})`, backgroundSize: 'cover', backgroundPosition: 'center' }} className="main6 lg:hidden  max-w-[1140px] mx-auto lg:h-[340px] mt-10 mb-10 flex items-center lg:px-12 px-3 pt-5 rounded-[20px]">
              <div className="flex flex-col lg:gap-8 gap-4 lg:mb-0 mb-10">
                <div>
                  <h1 className="lg:text-[36px] md:text-[36px] text-[20px] font-bold text-white bg-[#8436E8] w-fit px-5 py-2 rounded-[10px]">Бесплатная</h1>
                  <h1 className="text-[20px] md:text-[36px]  font-bold ml-2">доставка</h1>
                </div>
                <p className="lg:p-0 p-[0_200px_0_0]">Акция действует при заказе от 100 000 руб.</p>
                <div className="lg:flex md:flex hidden">
                  <Button p="Перейти к акции" />
                </div>
              </div>
            </div>
    
            <div className="max-w-[1170px] mx-auto px-4 flex overflow-auto lg:gap-0 gap-10 justify-between m-[30px_0]">
              <img className="absolute top-168 left-40 lg:flex hidden" src={i9} alt="" />
              <img className="absolute top-168 left-325 z-1 lg:flex hidden" src={i10} alt="" />
    
              <Com1 img={i11} p="Предложение для оптовиков, СП и дистрибьюторов" />
              <Com1 img={i12} p="Предложение для родительских комитетов" />
              <Com1 img={i13} p="Предложение для большая семья" />
              <Com1 img={i11} p="Предложение для родительских комитетов" />
            </div>
          </div>
    
          <div className="main2 bg-[linear-gradient(190deg,#C843A3,#8436E8,#00FFFF)] text-white p-[40px_0]">
            <div className="max-w-[1140px] mx-auto px-4">
              <img className="absolute left-187 top-227" src={i14} alt="" />
              <img className="absolute left-220 top-209" src={i15} alt="" />
              <h1 className="lg:text-[32px] md:text-[32px] text-[22px] font-bold pb-9">Наши торговые марки</h1>
              <div className="flex flex-wrap items-center md:justify-center md:gap-20 lg:justify-between lg:gap-0 gap-4">
                <div className="text-center  lg:p-[10px_20px] p-[5px_10px] rounded-4xl bg-[#00000046] backdrop-blur-md">
                  <img className="lg:w-fit md:w-[260px] w-[150px]" src={i16} alt="" />
                  <p>Бомба слайм</p>
                </div>
                <div className="text-center  lg:p-[10px_20px] p-[5px_10px] rounded-4xl bg-[#00000046] backdrop-blur-md">
                  <img className="lg:w-fit md:w-[260px] w-[150px]" src={i17} alt="" />
                  <p>Научно нескучно</p>
                </div>
                <div className="text-center  lg:p-[10px_20px] p-[5px_10px] rounded-4xl bg-[#00000046] backdrop-blur-md">
                  <img className="lg:w-fit md:w-[260px] w-[150px]" src={i18} alt="" />
                  <p>EASY BEADS</p>
                </div>
                <div className="text-center  lg:p-[10px_20px] p-[5px_10px] rounded-4xl bg-[#00000046] backdrop-blur-md">
                  <img className="lg:w-fit md:w-[260px] w-[150px]" src={i19} alt="" />
                  <p>Magical crystal</p>
                </div>
              </div>
            </div>
          </div>
    
          <div className="main3 max-w-[1140px] mx-auto px-4 mt-15 mb-15">
            <div className="lg:flex justify-between items-center">
              <div>
                <h1 className="lg:text-[32px] md:text-[36px] text-[22px] font-bold mb-5">Слаймы</h1>
                <p className="text-[#595959]">Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно <br /> клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику. </p>
              </div>
              <p className="text-[#E026EE]">Показать все товары</p>
            </div>
            <div className="mt-10 flex overflow-auto lg:gap-0 gap-5 justify-between">
              <div>
                <Com2 className="img" imgStyle={{ marginLeft: '285px' }} img={i24} icon={i20} icon2={i28} p="Слайм большой набор для девочек (добавки шармики" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
              <div>
                <Com2 imgStyle={{ marginLeft: '565px' }} img={i25} icon={i20} icon2={i28} p="Набор «Слим с блестками и глазками своими»" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
              <div>
                <Com2 imgStyle={{ marginLeft: '845px' }} img={i26} icon={i20} icon2={i28} p="Слайм большой набор для девочек (добавки шармики" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
              <div>
                <Com2 img={i27} icon={i20} icon2={i28} p="Слаймы набор для опытов сделай сам набор слаймов" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
            </div>
          </div>
    
          <div className="bg-[#F9F9F9] p-[1px_0]">
            <div className="main4 max-w-[1140px] mx-auto px-4 mt-15 mb-15">
              <div className="lg:flex justify-between items-center">
                <div>
                  <h1 className="lg:text-[32px] md:text-[32px] text-[22px] font-bold mb-5">
                    Наполнители для слаймов
                  </h1>
                  <p className="text-[#595959]">
                    Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно <br />
                    клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику.
                  </p>
                </div>
    
                <p className="text-[#E026EE]">Показать все товары</p>
              </div>
    
              <div className="mt-10 flex overflow-auto lg:gap-0 gap-5 justify-between items-center">
                <div>
                  <Com2 imgStyle={{ marginLeft: '285px', marginTop: '780px' }} img={i29} icon={i20} icon2={i28} p="Слайм большой набор для девочек (добавки шармики)" b="10 249 ₽/опт" p2="1 215 ₽" />
                  <Button p="В корзину" />
                </div>
    
                <div>
                  <Com2 imgStyle={{ marginLeft: '565px', marginTop: '780px' }} img={i30} icon={i20} icon2={i28} p="Набор «Слим с блестками и глазками своими»" b="10 249 ₽/опт" p2="1 215 ₽" />
                  <Button p="В корзину" />
                </div>
    
                <div>
                  <Com2 imgStyle={{ marginLeft: '845px', marginTop: '780px' }} img={i31} icon={i20} icon2={i28} p="Слайм большой набор для девочек (добавки шармики)" b="10 249 ₽/опт" p2="1 215 ₽" />
                  <Button p="В корзину" />
                </div>
    
                <div>
                  <Com2 imgStyle={{ marginTop: '780px' }} img={i32} icon={i20} icon2={i28} p="Слаймы набор для опытов сделай сам набор слаймов" b="10 249 ₽/опт" p2="1 215 ₽" />
                  <Button p="В корзину" />
                </div>
    
              </div>
    
            </div>
          </div>
    
          <div className="main5 max-w-[1140px] mx-auto px-4 mt-15 mb-15">
            <div className="lg:flex justify-between items-center">
              <div>
                <h1 className="lg:text-[32px] md:text-[32px] text-[22px] font-bold mb-5">Аквамозаика</h1>
                <p className="text-[#595959]">Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно <br /> клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику. </p>
              </div>
              <p className="text-[#E026EE]">Показать все товары</p>
            </div>
            <div className="mt-10 flex overflow-auto lg:gap-0 gap-5 justify-between items-center">
              <div>
                <Com2 imgStyle={{ marginLeft: '285px', marginTop: '1560px' }} img={i33} icon={i20} icon2={i28} p="Слайм большой набор для девочек (добавки шармики" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
              <div>
                <Com2 imgStyle={{ marginLeft: '565px', marginTop: '1560px' }} img={i34} icon={i20} icon2={i28} p="Набор «Слим с блестками и глазками своими»" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
              <div>
                <Com2 imgStyle={{ marginLeft: '845px', marginTop: '1560px' }} img={i35} icon={i20} icon2={i28} p="Слайм большой набор для девочек (добавки шармики" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
              <div>
                <Com2 imgStyle={{ marginTop: '1560px' }} img={i36} icon={i20} icon2={i28} p="Слаймы набор для опытов сделай сам набор слаймов" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
            </div>
          </div>
    
          <div style={{ backgroundImage: `url(${i41})`, backgroundSize: 'cover', backgroundPosition: 'center' }} className="main6 max-w-[1140px] mx-auto lg:h-[340px] md:h-[320px] h-[220px] lg:mt-20 mt-10 lg:mb-20 mb-10 flex items-center lg:px-12 px-3 rounded-[20px]">
            <div className="flex flex-col lg:gap-8 md:gap-8 gap-4 md:mb-0 lg:mb-0 mb-20">
              <h1 className="lg:text-[36px] md:text-[36px] text-[17px] font-bold text-white bg-[#8436E8] w-fit px-5 py-2 rounded-[10px]">Бесплатная доставка</h1>
              <p className="lg:p-0 p-[0_200px_0_0]">Акция действует при заказе от 100 000 руб.</p>
              <div className="lg:flex md:flex hidden">
                <Button p="Перейти к акции" />
              </div>
            </div>
          </div>
    
          <div className="main7 max-w-[1140px] mx-auto px-4 mt-15 mb-15">
            <div className="lg:flex justify-between items-center">
              <div>
                <h1 className="lg:text-[32px] md:text-[32px] text-[22px] font-bold mb-5">Наборы для опытов</h1>
                <p className="text-[#595959]">Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно <br /> клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику. </p>
              </div>
              <p className="text-[#E026EE]">Показать все товары</p>
            </div>
            <div className="mt-10 flex overflow-auto lg:gap-0 gap-5  justify-between items-center">
              <div>
                <Com2 imgStyle={{ marginLeft: '285px', marginTop: '2720px' }} img={i42} icon={i20} icon2={i28} p="Слайм большой набор для девочек (добавки шармики" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
              <div>
                <Com2 imgStyle={{ marginLeft: '565px', marginTop: '2720px' }} img={i43} icon={i20} icon2={i28} p="Набор «Слим с блестками и глазками своими»" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
              <div>
                <Com2 imgStyle={{ marginLeft: '845px', marginTop: '2720px' }} img={i44} icon={i20} icon2={i28} p="Слайм большой набор для девочек (добавки шармики" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
              <div>
                <Com2 imgStyle={{ marginTop: '2720px' }} img={i45} icon={i20} icon2={i28} p="Слаймы набор для опытов сделай сам набор слаймов" b="10 249 ₽/опт" p2="1 215 ₽" />
                <Button p="В корзину" />
              </div>
            </div>
          </div>
    
          <div className="bg-[#F9F9F9] p-[1px_0]">
            <div className="main8 max-w-[1140px] mx-auto px-4 mt-15 mb-15">
              <div className="lg:flex justify-between items-center">
                <div>
                  <h1 className="text-[32px] md:text-[32px] font-bold mb-5">Наборы с эпоксидной смолой</h1>
                  <p className="text-[#595959]">Игрушка-антистресс, представляющая собой пластичную, хорошо тянущуюся, одновременно <br /> клейкую и сохраняющую своё единство массу. Малышам помогает развить моторику. </p>
                </div>
                <p className="text-[#E026EE]">Показать все товары</p>
              </div>
              <div className="mt-10 flex overflow-auto lg:gap-0 gap-5 justify-between items-center">
                <div>
                  <Com2 imgStyle={{ marginLeft: '285px', marginTop: '3500px' }} img={i37} icon={i20} icon2={i28} p="Слайм большой набор для девочек (добавки шармики" b="10 249 ₽/опт" p2="1 215 ₽" />
                  <Button p="В корзину" />
                </div>
                <div>
                  <Com2 imgStyle={{ marginLeft: '565px', marginTop: '3500px' }} img={i38} icon={i20} icon2={i28} p="Набор «Слим с блестками и глазками своими»" b="10 249 ₽/опт" p2="1 215 ₽" />
                  <Button p="В корзину" />
                </div>
                <div>
                  <Com2 imgStyle={{ marginLeft: '845px', marginTop: '3500px' }} img={i39} icon={i20} icon2={i28} p="Слайм большой набор для девочек (добавки шармики" b="10 249 ₽/опт" p2="1 215 ₽" />
                  <Button p="В корзину" />
                </div>
                <div>
                  <Com2 imgStyle={{ marginTop: '3500px' }} img={i40} icon={i20} icon2={i28} p="Слаймы набор для опытов сделай сам набор слаймов" b="10 249 ₽/опт" p2="1 215 ₽" />
                  <Button p="В корзину" />
                </div>
              </div>
            </div>
    
            <div style={{ backgroundImage: `url(${i46})`, backgroundSize: 'cover', backgroundPosition: 'center' }} className="main9 max-w-[1140px] mx-auto lg:h-[340px] md:h-[320px] h-[220px] mt-15 mb-15 flex justify-between items-center lg:px-12 px-3 rounded-[20px]">
              <div className="lg:flex hidden">
                <img className="absolute top-1380 w-[86px]" src={i48} alt="" />
              </div>
              <div className="flex flex-col lg:gap-8">
                <h1 className="lg:text-[32px] md:text-[32px] text-[20px] font-bold">Наборы с эпоксидной смолой</h1>
                <p>Жмите на кнопку «Уведомить, когда будет», <br /> и мы напишем, когда придет товар. </p>
                <div className="lg:flex md:flex hidden md:mt-5">
                  <Button p="Уведомить, когда будет" />
                </div>
              </div>
              <div>
                <img className="lg:w-[500px] md:w-[400px] w-[220px]" src={i47} alt="" />
              </div>
            </div>
          </div>
    
          <div className="main10 max-w-[1140px] mx-auto px-4 mt-15 mb-15">
            <h1 className="lg:text-[32px] md:text-[32px] text-[20px] font-bold">Слаймы оптом с доставкой по России</h1>
            <div className="lg:flex md:flex md:flex-wrap justify-between mt-10">
              <Com3 img={i50} h2="Минимальная сумма закупки" p="Не берите лишнего, берите столько, сколько требуется. Даже по одной штуке разных брендов. Мы отгружаем заказ от 10000 рублей" />
              <Com3 img={i51} h2="Широкий территориальный охват" p="Мы работаем со всей Россией и странами ближнего зарубежья. Доставка осуществляется СДЭКом, готовы обсуждать и ваши способы" />
              <Com3 img={i52} h2="Здоровье детей на первом месте" p="В составе наших слаймов отсутствует жесткая химия. В основе натуральное сырье и пищевые красители. Имеются сертификаты качества" />
              <Com3 img={i53} h2="Продаем развивающие игры с 2010 года" p="Мы знаем все особенности работы с детским товаром. Все оптовые цены в меню указаны без учета скидок." />
            </div>
    
            <div className="lg:m-[70px_0] md:mt-70 m-[200px_0_70px_0]">
              <div>
                <img className="absolute lg:top-1630 z-1 lg:left-108 top-1645 md:top-1777 md:left-90 md:w-[70px] left-42 bg-gradient-to-r from-[#c6005cad] to-[#820a84a6] rounded-[50%] p-3 lg:w-fit w-[60px]" src={i49} alt="" />
                <img className="absolute lg:top-1606 top-1635 lg:left-50 left-12 md:top-1750 md:left-25 md:w-[600px] lg:w-fit w-[300px]" src={i54} alt="" />
              </div>
              <div className="bg-gradient-to-r from-[#F127B1] to-[#A919D1] text-white lg:p-[30px_30px_30px_220px] md:w-[750px] md:m-auto md:p-[100px_30px_30px_30px] p-[60px_20px_20px_20px] rounded-[8px] flex flex-col gap-3 lg:w-[745px] w-[358px] lg:ml-92">
                <h2 className="text-[16px] font-bold">Слайм - популярный и легко продаваемый товар, с возможностью торговой наценки от 100%</h2>
                <p>Наш интернет-магазин предлагает оптовым покупателям  игрушки по очень выгодным ценам, для продажи в прикассовой зоне продуктовых магазинов, на островках в торговых центрах, в магазинах игрушек.</p>
                <p>Наша компания активно сотрудничает как с юридическими лицами так и с физическими лицами, предоставляется вся необходимая сопроводительная документация. Минимальная сумма заказа от 10 000 руб. Заказы от 100 000 руб., отправляем по России бесплатно.</p>
              </div>
            </div>
          </div>
    
          <div className="main11 bg-[#F9F9F9]  mt-15 mb-15">
            <div className="max-w-[1140px] mx-auto px-4  pt-20 pb-20">
              <div className="lg:text-[32px] md:text-[32px] text-[22px] font-bold lg:flex items-center gap-2">
                <h1 >Отзывы клиентов из</h1>
                <h1 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">Wildberries</h1>
              </div>
              <div className="mt-10 flex flex-wrap gap-[40px] lg:ml-0 ml-2">
                <Com4 img={i56} h2="Андрей" icon={i55} icon2={i61} icon3={i62} icon4={i63} p="31 мая, 18:22" about="Берём уже второй раз. Восторгу нет предела! Первый раз дизайны выдумывали сами, в этот раз делали по брошюрке. Детям неимоверно интересно! Моим 4 и 2,8. Качество великолепное! А какое разнообразие! За такую сумму." />
                <Com4 img={i58} h2="Виталий" icon={i55} p="31 мая, 18:22" about="Хороший набор. Подарила на шестилетие племяшке. Она писала от восторга. Очень ей понравилось. Слвймы к рукам не липнут. Вкусно пахнут. Единственное, мне показалось, что мало наполнителей. Совсем по щепотке в каждом." />
                <Com4 img={i56} h2="Андрей" icon={i55} icon2={i61} icon3={i62} icon4={i63} p="31 мая, 18:22" about="Берём уже второй раз. Восторгу нет предела! Первый раз дизайны выдумывали сами, в этот раз делали по брошюрке. Детям неимоверно интересно! Моим 4 и 2,8. Качество великолепное! А какое разнообразие! За такую сумму." />
                <Com4 img={i57} h2="Дарья" icon={i55} p="31 мая, 18:22" about="Очень крутой набор) ребёнку подарили на день рождения, были в восторге и она и я. Заказали на подарок- получатель тоже в восторге) только в этот раз вместо формочки звездочка-колокольчик. Хотя на листовке с составом набора" />
                <Com4 img={i56} h2="Валентин" icon={i55} icon2={i61} icon3={i62} icon4={i63} icon5={i64} p="31 мая, 18:22" about="Взяли в подарок) Быстро пришел заказ) Упакован очень хорошо в пупырчатую пленку)Ребенок очень рад 😍 " />
                <Com4 img={i57} h2="Марина" icon={i55} icon2={i61} p="31 мая, 18:22" about="Набор классный👍🏻 дочь в восторге 😍 на день рождения, были в восторге и она и Пер пришло в коробке, хорошо упаковано! Спасибо продавцу👍🏻" />
              </div>
              <div className="flex justify-center mt-10">
                <Button p="Показать еще" />
              </div>
            </div>
          </div>
    
          <div className="main12 max-w-[1140px] mx-auto px-4  mt-15 mb-15">
            <h1 className="lg:text-[32px] text-[22px] font-bold mb-5">С нами легко начать работать</h1>
            <p className="text-[#595959]">Работаем официально и предоставляем все документы. Возможна отсрочка платежа.</p>
            <div className="lg:flex justify-between lg:ml-0 ml-2">
              <Com5 h1="01" h2="Оставьте контакты" p="Оставьте заявку и вам на почту сразу же придет прайс-лист. А потом вам позвонит наш специалист." />
              <Com5 h1="02" h2="Отправим образцы" p="Мы проведем демонстрацию у вас, отправим вам образцы." />
              <Com5 h1="03" h2="Согласуем условия" p="Вы оцените нашу продукцию и мы с вами согласуем, како й товар вы хотите заказать." />
              <Com5 h1="04" h2="Отправим заказ" p="В течение 2 рабочих дней мы привезем продукцию." />
            </div>
          </div>
    
          <div className="main13 bg-[linear-gradient(20deg,#FF1DE8,#B228BE,#8D30D6,#7652DC,#00FFFF)] text-white max-w-[1140px] mx-auto px-4 mt-15 mb-15 rounded-[5px]">
            <div className="lg:px-20 lg:py-20 py-10 flex flex-col gap-7">
              <img className="w-fit lg:flex hidden absolute left-225 top-2086 z-2" src={i59} alt="" />
              <h1 className="lg:text-[32px] md:text-[32px] text-[20px] font-bold">Получить предложение</h1>
              <p className="lg:p-[0_420px_0_0]">Мы отправим Вам на почту подробное письмо о наших возможностях и уникальных условиях СПЕЦИАЛЬНО для вашего бизнеса!</p>
    
              <div className="lg:flex md:flex justify-between">
                <div className="flex flex-col gap-3">
                  <input className="bg-white text-[#595959] w-[360px] p-[10px_15px] rounded-[4px] text-[14px] font-normal" type="text" placeholder="Имя" />
                  <input className="bg-white text-[#595959] w-[360px] p-[10px_15px] rounded-[4px] text-[14px] font-normal" type="text" placeholder="Телефон" />
                  <input className="bg-white text-[#595959] w-[360px] p-[10px_15px] rounded-[4px] text-[14px] font-normal" type="text" placeholder="E-mail" />
                  <input className="bg-white text-[#595959] w-[360px] p-[10px_15px] rounded-[4px] text-[14px] font-normal" type="text" placeholder="Город" />
                </div>
                <div>
                  <textarea className="bg-white text-[#595959] w-[360px] lg:mt-0 md:mt-0 mt-5 lg:w-[570px] md:w-[380px] p-[10px_15px] rounded-[4px] text-[14px] font-normal" placeholder="Напишите, что вас заинтересовало или свой вопрос. Мы сможем подготовиться к нашей беседе"></textarea>
                </div>
              </div>
    
              <div className="lg:flex md:flex justify-between">
                <div className="flex items-center gap-3">
                  <input className="w-6 h-6  rounded appearance-none bg-white checked:border-[#E026EE] checked:after:content-['✓'] checked:after:text-[#E026EE] checked:after:flex checked:after:items-center checked:after:justify-center checked:after:text-[14px]" type="checkbox" />
                  <p>Я принимаю условия передачи информации</p>
                </div>
    
                <div className="lg:mt-0 mt-6">
                  <button className="bg-[#FFCA10] text-black w-[170px] rounded-[30px] p-[9px_10px] text-[14px] font-semibold">Отправить заявку</button>
                </div>
              </div>
            </div>
          </div>
    
          <div className="main14 bg-[#F9F9F9] mt-15 mb-15" >
            <div className="max-w-[1140px] mx-auto px-4 pt-20 pb-20">
              <h1 className="lg:text-[32px] md:text-[32px] text-[22px] font-bold mb-5">Популярные вопросы</h1>
              <div className="flex flex-col gap-2">
                <Com6 h1="Работаете ли вы с физическими лицами?" img={i60} />
                <Com6 h1="Как сделать заказ и как осуществляется доставка?" img={i60} p="Прежде чем сделать заказ, стоит рассчитать стоимость. Сделать это можно заполнив форму в начале сайта. Опытные консультанты ответят на заявку и примут заказ. Можно заказать перевозку незамедлительно. Грузовое такси прибудет по указанному адресу в максимально короткие сроки" />
                <Com6 h1="Есть ли у вас образцы? Высылаете ли образцы?" img={i60} />
                <Com6 h1="Какая минимальная сумма отгрузки?" img={i60} />
                <Com6 h1="Какие сроки и стоимость доставки груза в регион?" img={i60} />
                <Com6 h1="Можно ли фасовать слайм в упаковку с собственным брендом?" img={i60} />
              </div>
            </div>
          </div>
    
          <div className="main15 max-w-[1140px] mx-auto px-4 mt-15 mb-15">
            <h1 className="text-[32px] md:text-[32px] font-bold mb-5">Новости и события компании</h1>
            <div className="flex overflow-auto lg:gap-0 gap-10 justify-between">
              <Com1 img={i11} p="Чем занять ребёнка: варианты настольных игр" p2="Для непосед от 3 до 15 лет." />
              <Com1 img={i12} p="10 крутых товаров для саморазвития" p2="Прокачайте тело, мозг, навыки и финансы." />
              <Com1 img={i13} p="10 крутых игрушек для детей" p2="Модели, которые впечатляют даже родителей." />
              <Com1 img={i11} p="Топ-10 антистресс-игрушек" p2="Обзор аксессуаров, которые займут руки и успокоят нервы." />
            </div>
          </div>
    
          <div className="main16 bg-[#F9F9F9] mt-10">
            <div className="max-w-[1140px] mx-auto px-4 pt-10 pb-10 lg:flex justify-between">
              <div className="flex flex-col gap-3">
                <h2 className="text-[15px] font-semibold">Полезный контент всегда под рукой</h2>
                <p className="text-gray-400 p-[0_100px_0_0]">Рассказываем, как упростить работу, освободить время для других важных дел и делимся важными новостями для бизнеса.</p>
                <img className="w-fit" src={i65} alt="" />
              </div>
              <div className="lg:mt-0 mt-10">
                <img className="w-fit md:w-[100%]" src={i66} alt="" />
              </div>
            </div>
          </div>
    </>
  );
}
