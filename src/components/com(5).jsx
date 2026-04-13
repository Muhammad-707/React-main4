




export default function com5(props) {
  return (
    <div className="w-[260px] md:w-[660px] flex  lg:flex-col  gap-5 lg:mt-0 mt-5">
      <div className="flex lg:items-end">
        <h1 className="text-[45px] font-extrabold text-[#F3F3F3]">{props.h1}</h1>
        <h1 className="text-[#E026EE] lg:flex hidden font-black">..................................</h1>
      </div>
      <div>
        <h2 className="text-[15px] font-bold lg:mb-0 mb-3">{props.h2}</h2>
        <p>{[props.p]}</p>
      </div>
    </div>
  )
}
