import { useRef } from "react"
import RoundedThing from "./additional_components/Rounded_things"
import SquareThing from "./additional_components/square_things"
import { useTextReveal } from "./hooks/useTextReveal"

export function Herosection(){
    const sectionRef = useRef<HTMLDivElement>(null);
    useTextReveal(sectionRef);

    return(
        <div ref={sectionRef} className=" herosection-wrapper
                    w-[100dvw] 
                    h-[60dvh] md:h-[100dvh]
                    bg-[pink]
        ">
                
<div className="hero-content relative w-full h-full
    [container-type:inline-size] text-white font-body">

    {/* Main heading */}
    <div className="absolute top-[5%] left-[4%] w-[90%]">

        <div className="relative w-full">

            <h1 data-reveal className="text-[12.5cqw] font-heading font-extrabold
                tracking-[-0.06em] leading-[0.9]">
                YOUR
            </h1>

            <span data-reveal className="absolute top-[5.5cqw]
                left-[10cqw] text-[16cqw]
                font-script font-normal
                text-[#b5d57f] leading-none z-10">
                Lifestyle
            </span>

            <h1 data-reveal className="text-[12.5cqw] font-heading font-extrabold
                tracking-[-0.06em] leading-[0.9]
                mt-[9.5cqw] ml-[4.5cqw]">
                REDEFINED
            </h1>

            {/* Decorative dots */}
            <div className="absolute top-[3cqw]
                left-[38cqw] flex flex-col gap-[0.8cqw]">

                {[7, 8].map((count, row) => (
                    <div key={row}
                        className="flex gap-[0.8cqw]">

                        {Array.from({ length: count }).map((_, i) => (
                            <span
                                key={i}
                                className="w-[0.45cqw]
                                    h-[0.45cqw] rounded-full"
                                style={{
                                    backgroundColor:
                                        i === 2 || i === 3
                                            ? "#b5d57f"
                                            : "#ffffff"
                                }}
                            />
                        ))}

                    </div>
                ))}

            </div>

        </div>

    </div>


    {/* Rounded pattern - top right */}
    <div className="absolute top-[6%] right-[4%]
        [&>div]:bg-transparent!
        [&>div>div]:bg-white!">

        <RoundedThing
            width="18cqw"
            height="5.6cqw"
        />

    </div>


    {/* Square pattern - right side */}
    <div className="absolute top-[36%] right-[4%]
        w-[3.4cqw] h-[25cqw] opacity-30">

        <div className="absolute top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2
            rotate-90">

            <SquareThing
                width="25cqw"
                height="3.4cqw"
            />

        </div>

    </div>


    {/* Small green description */}
    <div className="absolute left-[4%] bottom-[23%]">

        <p data-reveal className="text-[#b5d57f] font-body font-normal
            text-[max(11px,1.4cqw)] leading-[1.4]">

            Bamboo bottles,
            <br />
            cups & everyday
            <br />
            essentials

        </p>

    </div>


    {/* Bottom description */}
    <div className="absolute bottom-[8%] left-[4%]
        w-[35%]">

        <p data-reveal className="text-white/75 font-body font-normal
            text-[max(10px,1.1cqw)] leading-[1.6]">

            Thoughtfully crafted bamboo essentials
            that bring nature, simplicity and timeless
            design into everyday life.

        </p>

    </div>


    {/* Bottom-right CTA */}
    <div className="absolute bottom-[7%] right-[4%]
        flex items-stretch">

        <a href="#collection"
            className="bg-white text-black
                px-[1.7cqw] py-[1.3cqw]
                rounded-[0.7cqw]
                text-[max(10px,1.2cqw)]
                font-body font-medium
                flex items-center justify-center
                cursor-pointer">

            Explore Collection

        </a>

        <a href="#collection"
            aria-label="Explore collection"
            className="bg-white text-black
                px-[1.3cqw] rounded-[0.7cqw]
                flex items-center justify-center
                cursor-pointer">

            <svg
                className="w-[max(14px,1.6cqw)]
                    h-[max(14px,1.6cqw)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M4 8h16l-2 12H6L4 8Z" />
                <path d="M8 8V6a4 4 0 0 1 8 0v2" />
                <path d="M5 15h14" />
            </svg>

        </a>

    </div>

</div>








        </div>
    )
}