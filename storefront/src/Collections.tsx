import RoundedThing from "./additional_components/Rounded_things"
import { Section_header } from "./additional_components/Section_header"
import SquareThing from "./additional_components/square_things"

export function Collections(){
    return(
        <div className="
            w-[100dvw] h-[150dvh]
        ">
            <Section_header name={"collection"} number={"/02"} />
            <div className="h-[75%] w-[96%] md:w-[90%] 
                bg-[white]
                mx-[5%] md:mx-[5%]">
                <div className="section-main-wrapper-top
                        w-[100%] h-[30%]
                        flex flex-col md:flex-row 
                    ">
                        <div 
                        className=" md:w-[50%] my-[2%] " >
                            <h1 className="text-4xl md:text-5xl">
                                A little more nature in

                                <span className="flex items-center gap-2 w-full">
                                    <span className="text-5xl sm:text-6xl md:text-7xl whitespace-nowrap shrink-0">
                                        every day.
                                    </span>

                                    <span className="flex-1 min-w-0">
                                        <RoundedThing width="100%" height="4.5rem" />
                                    </span>
                                </span>
                            </h1>
                        </div>
                        <div className="px-5 md:w-[50%] mt-[2%]">
                            <p className=" hidden md:block md:text-base ">We believe the things we use every day should bring us closer to nature. From everyday essentials to thoughtfully designed homeware, we embrace the natural beauty of bamboo to create products that blend simplicity, functionality and timeless design. </p>
                        </div>
                    
                </div>
                
                {/* write code to make the box design */}
                <div className="box-design-kinda-thing w-[100%] h-[10%] bg-[white] mr-[2%] flex flex-row
                    border-b
                "
                                
                >
                    <span className=" inline-block mr-[2%]">sort by</span>
                    <SquareThing width="70%" height="100%"/>
                    <span className="mx-[2%]"> something</span>
                    <span className="mx-[2%]">something</span>
                </div>
                <div className="section-main-wrapper-bottom h-[70%] w-[100%] bg-[pink] mr-[2%] md:mr-[0]"
                > 
                </div>
            </div>
        </div>
    )
}