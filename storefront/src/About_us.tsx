import { useRef } from "react"
import { Section_header } from "./additional_components/Section_header"
import { useTextReveal } from "./hooks/useTextReveal"

export function About_us(){
    const sectionRef = useRef<HTMLDivElement>(null);
    useTextReveal(sectionRef);

    return(
        <div ref={sectionRef} className="
            w-[100dvw] h-[100dvh]
             bg-linear-to-b from-[#f0f0f0] to-white
             border-b border-[#F6F6F6]
        ">
            <Section_header name={"About Us"} number={"/01"}/>

            <div className="section-main
                h-[75%] w-[96%] md:w-[90%] 
                mx-[2%] md:mx-[5%]

               
            ">
                <div data-reveal-group className="section-main-wrapper-top
                    w-[100%] h-[40%]
                    flex flex-col md:flex-row 
                ">
                    <div 
                    className=" md:w-[50%] my-[2%]">
                    <h1 data-reveal className=" text-4xl md:text-5xl">Rooted in nature.
                        <br/> Designed for 
                        <span className="text-6xl md:text-7xl font-script">Life</span></h1>
                    </div>
                    <div className="px-5 md:w-[50%] mt-[2%]">
                        <p data-reveal className="text-base">We believe the things we use every day should bring us closer to nature. From everyday essentials to thoughtfully designed homeware, we embrace the natural beauty of bamboo to create products that blend simplicity, functionality and timeless design. </p>
                    </div>
                   
                </div>
                <div className="section-main-wrapper-bottom
                    w-[100%] h-[50%] flex flex-row
                ">
                    <img className="
                    w-[30%] aspect-[5/3] object-cover object-center
                    rounded-xl
                    " src="../asssets/Gemini_Generated_Image_af8d8ba50ffa57de.png"></img>
                    <div></div>
                    <div><div></div><div></div></div>
                </div>
            </div>

        </div>
    )
}