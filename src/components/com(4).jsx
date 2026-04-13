



export default function Com4(props) {
    return (
        <div className="w-[340px] p-[30px] rounded-[5px] shadow-[0_0_10px_lightgray] flex flex-col gap-4 h-fit">
            <div className="flex items-center gap-5">
                <img src={props.img} alt="" />
                <div>
                    <h2 className="text-[15px] font-semibold mb-2">{props.h2}</h2>
                    <img src={props.icon} alt="" />
                </div>
            </div>
            <div>
                <p>{props.about}</p>
            </div>
            <div className="flex items-center gap-5">
                <img src={props.icon2} alt="" />
                <img src={props.icon3} alt="" />
                <img src={props.icon4} alt="" />
                <img src={props.icon5} alt="" />
            </div>
            <div>
                <p className="text-[#BCBCBC]">{props.p}</p>
            </div>
        </div>
    )
}