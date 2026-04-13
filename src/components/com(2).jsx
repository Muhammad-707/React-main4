


export default function Com2(props) {
    return (
        <div className="lg:w-[262px] md:w-[262px] w-[170px] rounded-xl">
            <img style={props.imgStyle} className="absolute left-58 top-363 md:hidden hidden lg:flex" src={props.icon} alt="" />
            <img className="rounded-t-xl" src={props.img} alt="" />
            <div className="p-3">
                <p>{props.p}</p>
                <div className="flex items-center justify-between  gap-2 pt-3">
                    <div className="lg:flex md:flex gap-2 flex-wrap">
                        <b className="lg:text-[17px] md:text-[17px] font-bold">{props.b}</b>
                        <p className="line-through text-[#595959]">{props.p2}</p>
                    </div>
                    <img src={props.icon2} alt="" />
                </div>
            </div>
        </div>
    )
}
