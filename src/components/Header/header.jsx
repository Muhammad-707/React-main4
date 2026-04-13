import i1 from "../../assets/Vector1.png"
import i2 from "../../assets/Frame 91.png"
import i3 from "../../assets/Лого.png"
import i4 from "../../assets/Icon marker white.png"
import i5 from "../../assets/Icon basket.png"
import i21 from "../../assets/Group.png"
import i23 from "../../assets/Frame 1851.png"
import i70 from "../../assets/Group 1.png"

export default function Header() {
    return (
            <header>
                <div className="top">
                        <div className="bg-[#290C4F]  text-white p-[10px_0]">
                          <div className="lg:flex hidden items-center justify-between max-w-[1140px] mx-auto px-4">
                
                            <div className="flex items-center gap-10">
                              <p>Доставка</p>
                              <p>Контакты</p>
                              <select className="bg-transparent border-none outline-none">
                                <option>О нас</option>
                                <option>О нас</option>
                              </select>
                            </div>
                
                            <div className="flex items-center gap-10">
                              <div className="flex items-center gap-2">
                                <img src={i1} alt="" />
                                <p>+7 (495) 320-93-80</p>
                              </div>
                              <img src={i2} alt="" />
                            </div>
                
                          </div>
                        </div>
                
                        <div className="bg-[#8436E8] text-white p-[10px_0]">
                          <div className="flex items-center justify-between max-w-[1140px] mx-auto px-4">
                            <img className="lg:hidden" src={i21} alt="" />
                            <img src={i3} alt="" />
                            <div className="lg:flex hidden items-center gap-3">
                              <img src={i4} alt="" />
                              <p>Доставка по всей России</p>
                            </div>
                            <div className="lg:flex hidden items-center gap-3">
                              <img src={i4} alt="" />
                              <p>Самовывоз по Москве</p>
                            </div>
                            <div className="bg-[linear-gradient(#FD17A1,#A11FCE)] w-[320px] lg:flex hidden items-center gap-5 p-[8px_10px] rounded-3xl">
                              <img src={i5} alt="" />
                              <span className="bg-[#FFCA10] text-black p-[5px_10px] rounded-2xl">1299 штук</span>
                              <p>На сумму 100 369 ₽</p>
                            </div>
                            <div className="hidden lg:hidden md:flex">
                              <button className="bg-[#FFCA10] text-black flex items-center gap-3 p-[10px_20px] rounded-[30px]">
                                <img src={i70} alt="" />
                                <p className="text-[14px] font-semibold">Каталог</p>
                              </button>
                            </div>
                            <div className="lg:hidden flex items-center gap-3">
                              <div className="flex gap-2 items-center">
                                <img className="lg:hidden w-[20px]" src={i1} alt="" />
                                <p className="lg:hidden md:flex hidden">+7 (495) 320-93-80</p>
                              </div>
                              <img className="lg:hidden" src={i23} alt="" />
                            </div>
                          </div>
                        </div>
                      </div>
            </header>
    );
}
