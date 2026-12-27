import { useRef } from "react"
import RoundedThing from "./additional_components/Rounded_things"
import { Section_header } from "./additional_components/Section_header"
import SquareThing from "./additional_components/square_things"
import { useTextReveal } from "./hooks/useTextReveal"

export function Collections(){
    const sectionRef = useRef<HTMLDivElement>(null);
    useTextReveal(sectionRef);

    return(
        <div ref={sectionRef} className="
            w-[100dvw] h-[150dvh]
            bg-linear-to-b from-[#f0f0f0] to-white
        ">
            <Section_header name={"collection"} number={"/02"} />
            <div className="h-[75%] w-[96%] md:w-[90%] 
                mx-[5%] md:mx-[5%]">
                <div data-reveal-group className="section-main-wrapper-top
                        w-[100%] h-[30%]
                        flex flex-col md:flex-row 
                    ">
                        <div 
                        className=" md:w-[50%] my-[2%] " >
                            <h1 className="text-4xl md:text-5xl">
                                <span data-reveal className="inline-block">A little more nature in</span>

                                <span className="flex items-center gap-2 w-full">
                                    <span data-reveal className="text-5xl sm:text-6xl md:text-7xl whitespace-nowrap shrink-0 font-script">
                                        Everyday.
                                    </span>

                                    <span className="flex-1 min-w-0">
                                        <RoundedThing width="100%" height="4.5rem" />
                                    </span>
                                </span>
                            </h1>
                        </div>
                        <div className="px-5 md:w-[50%] mt-[2%]">
                            <p data-reveal className=" hidden md:block md:text-base ">We believe the things we use every day should bring us closer to nature. From everyday essentials to thoughtfully designed homeware, we embrace the natural beauty of bamboo to create products that blend simplicity, functionality and timeless design. </p>
                        </div>
                    
                </div>
                
                {/* write code to make the box design */}
                <div data-reveal-group className="box-design-kinda-thing w-[100%] h-[10%] mr-[2%] flex flex-row
                    border-b border-[#F6F6F6]
                "
                                
                >
                    <span data-reveal className=" inline-block mr-[2%]">sort by</span>
                    <SquareThing width="70%" height="100%"/>
                    <span data-reveal className="mx-[2%]"> something</span>
                    <span data-reveal className="mx-[2%]">something</span>
                </div>
                <div data-reveal-group className="section-main-wrapper-bottom h-[70%] w-[100%] mr-[2%] md:mr-[0]"
                > 
                {/* <div className="section-main-left
                md:w-[20%] md:h-[100%] bg-[red]">
                    
                </div> */}
                <div className="
                    w-full flex flex-col md:flex-row
                    justify-between gap-6 md:gap-[4%]
                    my-[2%]
                ">

    {/* Left section */}
    <div className="
        w-full md:w-[16%]
        flex flex-col justify-between
        md:border-r border-gray-200
        pr-4 py-8
    ">
        <p data-reveal className="text-sm text-gray-500">
            Thoughtfully crafted
            <br />
            for everyday living.
        </p>

        <div className="flex items-center gap-2 mt-5">
            <div className="w-20 h-2 rounded-full bg-[#b5d57f]" />
            <div className="w-2 h-2 rounded-full bg-gray-300" />
            <div className="w-2 h-2 rounded-full bg-gray-300" />
        </div>
    </div>

    {/* Main product card */}
    <div className="
        w-full md:w-[46%]
        bg-[#f5f5f5] rounded-[28px]
        overflow-hidden
    ">

        {/* Product image */}
        <div className="
            relative w-full aspect-[4/3]
            rounded-[28px] overflow-hidden
        ">
            <img
                src="/asssets/bottle.png"
                className="w-full h-full object-cover"
                alt="Bamboo bottle"
            />

            {/* Image tags */}
            <div className="
                absolute bottom-4 left-4 right-4
                flex flex-wrap justify-between gap-2
            ">
                {["NEW ARRIVAL", "HANDCRAFTED", "ECO FRIENDLY"].map(tag => (
                    <span
                        key={tag}
                        className="
                            flex-1 text-center
                            bg-black/20 backdrop-blur-md
                            rounded-full px-3 py-1
                            text-white text-xs font-mono
                        "
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </div>

        {/* Product details */}
        <div className="p-5">

            <div className="flex justify-between items-center flex-wrap gap-2">
                <h2 data-reveal className="text-xl font-semibold">
                    Classic Bamboo Bottle
                </h2>

                <span className="text-[#efb94c] text-xl">
                    ★★★★★
                </span>
            </div>

            <p data-reveal className="text-sm text-gray-500 mt-2">
                Naturally crafted for
                <br />
                everyday hydration.
            </p>

            <div className="
                flex justify-between items-center
                flex-wrap gap-3 mt-5
            ">
                <div className="flex items-center gap-2">
                    <span className="text-3xl font-semibold">
                        ₹799
                    </span>

                    <span className="text-gray-500 line-through">
                        ₹999
                    </span>
                </div>

                <button className="
                    border border-[#18302c]
                    rounded-xl px-4 py-2
                    cursor-pointer
                ">
                    Add to cart
                </button>
            </div>
        </div>
    </div>

    {/* Right preview section */}
    <div className="w-full md:w-[30%]">

        <div className="
            featured-preview
            relative w-full aspect-[10/9]
            rounded-[28px] overflow-hidden
        " 
        style={{
    clipPath: `shape(
        from 8% 0%,

        line to 92% 0%,
        curve to 100% 8% with 100% 0%,

        curve to 90% 20% with 100% 15%,
        curve to 100% 28% with 100% 20%,

        line to 100% 92%,
        curve to 92% 100% with 100% 100%,

        line to 8% 100%,
        curve to 0% 92% with 0% 100%,

        line to 0% 80%,
        curve to 10% 70% with 0% 74%,
        curve to 0% 62% with 0% 70%,

        line to 0% 8%,
        curve to 8% 0% with 0% 0%,

        close
    )`
}}>
            <img 
                src="/asssets/table.png"
                className="w-full h-full object-cover"
                alt="Bamboo cup"
            />

            <div className="
                absolute bottom-4 left-4 right-4
                flex flex-wrap gap-2
            ">
                {["NATURAL", "HANDCRAFTED", "PREMIUM"].map(tag => (
                    <span
                        key={tag}
                        className="
                            bg-black/20 backdrop-blur-md
                            rounded-full px-3 py-1
                            text-white text-xs font-mono
                        "
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-end gap-3 mt-4">
            <button className="
                w-[75px] h-[45px]
                rounded-full bg-[#18302c]
                text-white cursor-pointer
            ">
                ←
            </button>

            <button className="
                w-[75px] h-[45px]
                rounded-full bg-[#b5d57f]
                text-[#18302c] cursor-pointer
            ">
                →
            </button>
        </div>
    </div>
</div>
                </div>
            </div>
        </div>
    )
}