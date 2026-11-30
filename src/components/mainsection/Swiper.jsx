import { SWIPER_DATA } from "../../utils/helper"
const Swiper = () => {
    return (
        <section>
            <div className="swiper-container max-w-297 w-full px-6 mx-auto">
                <div className="relative z-99 flex gap-6 -mt-13 max-sm:mt-10.75 max-xl:flex-wrap items-center justify-center max-sm:gap-3">
                    {SWIPER_DATA.map((items, idx) => (
                        <div
    key={idx}
    className="relative isolate py-5 cursor-pointer pl-18.75 pr-19.25 border border-black/16 rounded-lg h-fit bg-white max-sm:w-full flex flex-col items-center justify-center
    after:absolute after:inset-0 after:-z-10 after:rounded-lg after:bg-white after:transition-transform after:duration-300 after:ease-in
    hover:after:scale-y-[1.2143] hover:after:shadow-[0px_0px_40px_6px_#8080801F]
    max-sm:py-[22.5px] max-sm:px-6 after:border after:border-transparent hover:after:border-black/16 hover:border-transparent"
>
                            <div className="max-w-53 w-full max-sm:max-w-full">
                                <div className="size-14 max-sm:size-12 bg-orange-200 rounded-full mx-auto flex justify-center item-center">
                                    <img width={24} height={24}
                                        src={items.img}
                                        alt={items.title}
                                        className=""
                                    />
                                </div>

                                <h4 className="text-center leading-119 font-lato text-lg max-sm:text-base font-medium mt-4 max-sm:mt-3.5">{items.title}</h4>
                                <p className="w-full leading-150 text-center font-lato text-base font-normal mt-3 max-sm:mt-2 max-sm:text-sm">{items.para}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Swiper
