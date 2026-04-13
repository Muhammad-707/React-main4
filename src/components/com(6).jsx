


export default function com6(props) {
  return (
    <div className="bg-white p-[25px] flex flex-col">
        <div className="flex justify-between items-center">
            <h1>{props.h1}</h1>
            <img src={props.img} alt="" />
        </div>
        <p className="text-gray-400 pt-5">{props.p}</p>
    </div>
  )
}
