



export default function Com3(props) {
    return (
        <div className="lg:w-[240px] w-[300px] lg:ml-0 ml-5 flex lg:flex-col md:flex-col items-start lg:mt-0 mt-10  lg:gap-2 gap-6">
            <img className="w-fit mb-3" src={props.img} alt="" />
            <div>
                <h2 className="text-[15px] font-semibold">{props.h2}</h2>
                <p>{props.p}</p>
            </div>
        </div>
    )
}