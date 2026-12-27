import { useRef } from "react";
import { useTextReveal } from "../hooks/useTextReveal";

interface SectionHeaderProps {
    name: string;
    number: number | string;
}

export function Section_header(parameter: SectionHeaderProps){
    const headerRef = useRef<HTMLDivElement>(null);
    useTextReveal(headerRef);

    return(
        <div ref={headerRef} className=" section-header
                flex flex-col justify-center items-center
                w-[100%] h-[15dvh]
            ">
                <div className="section-header-wrapper
                 flex flex-row justify-between  items-center
                 w-[90%] h-[95%]
                ">
                    <span data-reveal className="section-name inline-block
                        bg-[#b5d57f] px-8 py-1
                        rounded-xl 
                    "> {parameter.name}</span> 
                    
                    <span data-reveal className="section-nummber inline-block
                        bg-[#9ab769] px-6 py-1
                        rounded-xl
                        ">{parameter.number}</span>
                </div>
                <div className="section-header-bottom
                    border-y border-[#F6F6F6] py-2
                    w-[90%] h-[5%]
                ">
    
                </div>
            </div>
    )
}