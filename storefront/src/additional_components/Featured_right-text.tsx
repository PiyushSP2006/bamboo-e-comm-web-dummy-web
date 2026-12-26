interface PreviewProps {
    image: string;
}

export function Featured_product_preview() {
    return (
        <div className="w-full bg-white rounded-xl 
            flex items-center gap-4 p-4">

            {/* Preview image */}
            <div className="w-[42%] aspect-[1.9/1] 
                rounded-[50%] overflow-hidden shrink-0">


            </div>

            {/* Preview text */}
            <div className="flex flex-col justify-center gap-2">

                <h3 className="text-xs md:text-sm 
                    font-medium text-[#182827]">
                    MODERN STYLISH SOFA
                </h3>

                <p className="text-[10px] md:text-xs 
                    text-[#687674] leading-relaxed">
                    Soft curves. Lasting comfort.
                    <br />
                    Simple shape. Natural warmth.
                </p>

            </div>
        </div>
    )
}