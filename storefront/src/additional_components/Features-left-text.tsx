export function Featured_product_details() {
    return (
        <div className="w-full h-full flex flex-col 
            justify-between p-[8%] text-white">

            {/* Product title */}
            <h1 data-reveal-group data-reveal className="text-4xl md:text-5xl 
                font-medium tracking-tight leading-none">
                Bamboo-<br />
                containersss

            </h1>

            <div data-reveal-group className="w-full">

                {/* Product specifications */}
                <div className="w-full flex flex-col gap-3 
                    text-xs md:text-sm">

                    <div data-reveal className="flex justify-between 
                        border-y border-white/10 py-3">
                        <span className="text-white/70">
                            Material
                        </span>
                        <span>SOME KIND OF BAMBOO IG</span>
                    </div>

                    <div data-reveal className="flex justify-between 
                        border-y border-white/10 py-3">
                        <span className="text-white/70">
                            Color
                        </span>
                        <span>WARM BROWN,GREEN </span>
                    </div>

                    <div data-reveal className="flex justify-between 
                        border-y border-white/10 py-3">
                        <span className="text-white/70">
                            Dimension
                        </span>
                        <span>32 × 30 × 29 IN</span>
                    </div>

                </div>

                {/* Available colours */}
                <div className="flex gap-2 mt-4">
                    <button aria-label="Yellow"
                        className="w-4 h-4 rounded-full bg-[#f5d000]" />

                    <button aria-label="White"
                        className="w-4 h-4 rounded-full bg-white" />

                    <button aria-label="Green"
                        className="w-4 h-4 rounded-full bg-[#b5d57f]" />
                </div>

                {/* Price and buttons */}
                <div className="flex items-center 
                    justify-between mt-8">

                    <span data-reveal className="text-xl font-medium">
                        rs480
                    </span>

                    <div className="flex items-center">

                        <button className="bg-[#b5d57f] 
                            text-[#182827] px-5 py-3 
                            rounded-lg text-sm font-medium 
                            cursor-pointer">
                            Buy Now
                        </button>

                        <button aria-label="Add to cart"
                            className="bg-[#b5d57f] 
                            text-[#182827] p-3 rounded-lg
                            cursor-pointer">

                            <svg
                                width="21"
                                height="21"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            >
                                <path d="M4 8h16l-2 12H6L4 8Z" />
                                <path d="M8 8V6a4 4 0 0 1 8 0v2" />
                                <path d="M5 15h14" />
                            </svg>

                        </button>

                    </div>
                </div>
            </div>
        </div>
    )
}