import { useRef } from "react";
import { Section_header } from "./additional_components/Section_header";
import RoundedThing from "./additional_components/Rounded_things";
import { Featured_product_details } from "./additional_components/Features-left-text";
import { Featured_product_preview } from "./additional_components/Featured_right-text";
import { useTextReveal } from "./hooks/useTextReveal";
export function Featured(){
    const sectionRef = useRef<HTMLDivElement>(null);
    useTextReveal(sectionRef);

    return(
        <div ref={sectionRef} className="w-[100dvw] h-[130dvh] my-[5%] bg-linear-to-b from-[#f0f0f0] to-white">
            <Section_header name={"Featured "} number={"/03"} />
            <div className="h-[75%] w-[96%] md:w-[90%] 
                mx-[5%] md:mx-[5%]">
            <div data-reveal-group className="section-main-wrapper-top
                                    w-[100%] h-[30%]
                                    flex flex-col md:flex-row 
                                ">
                <div 
                    className=" md:w-[70%] my-[2%] " >
                    <h1 className="text-4xl md:text-5xl">
                        <span data-reveal className="inline-block">Naturally beautiful. <br/>Exceptionally </span>
                        <span className="flex items-center gap-2 w-full">
                        <span data-reveal className="text-5xl sm:text-6xl md:text-7xl whitespace-nowrap shrink-0 font-script">
                            Everyday.
                        </span>
                        <span className="flex-1 min-w-0">
                             <RoundedThing width="80%" height="4.5rem" />
                        </span>
                        </span>
                    </h1>
                </div>
                <div className="px-0 md:w-[30%] mt-[2%] ">
                    <p data-reveal className=" hidden md:block md:text-base ">Meet our handpicked favourites, where natural textures meet thoughtful design. Discover everyday essentials that are as beautiful to look at as they are effortless to use. </p>
                </div>                            
            </div>
            <div className="section-main-wrapper-bottom w-[100%] h-[85%]  mt-[2.5%] flex flex-row">
                <div className="feature-section-main-left w-[55%] h-[100%] bg-[#192928] rounded-4xl">
                        <Featured_product_details/>
                </div>
                <div className="feature-section-main-right w-[40%] h-[90%]  my-[2%] mx-[2%]" style={{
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
    

                </div>
            </div>
            </div>
        </div>
    )
}