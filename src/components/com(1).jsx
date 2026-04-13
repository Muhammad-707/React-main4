



export default function Com1(props) {
  return (
    <div style={props.Style} className="flex-none shadow-[0_1px_10px_lightgray] lg:w-[260px] w-[350px] rounded-xl">
        <img className="rounded-t-xl lg:w-fit w-[350px]" src={props.img} alt="" />
        <div className="p-3">
          <p className="text-[14px] font-semibold">{props.p}</p>
          <p className="text-gray-400">{props.p2}</p>
        </div>
    </div>
  )
}
