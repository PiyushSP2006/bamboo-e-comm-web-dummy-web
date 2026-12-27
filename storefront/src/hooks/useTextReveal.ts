import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useTextReveal(containerRef: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const ctx = gsap.context(() => {
            const groups = container.querySelectorAll<HTMLElement>("[data-reveal-group]");

            if (groups.length > 0) {
                groups.forEach((group) => {
                    const found = group.querySelectorAll<HTMLElement>("[data-reveal]");
                    const elements =
                        found.length > 0
                            ? found
                            : group.hasAttribute("data-reveal")
                              ? [group]
                              : [];
                    if (elements.length === 0) return;

                    gsap.from(elements, {
                        opacity: 0,
                        y: 100,
                        duration: 1,
                        ease: "power3.out",
                        stagger: 0.1,
                        clearProps: "transform,opacity",
                        scrollTrigger: {
                            trigger: group,
                            start: group.dataset.revealStart ?? "top 85%",
                            toggleActions: "play none none none",
                            once: true,
                        },
                    });
                });
                return;
            }

            const elements = container.querySelectorAll<HTMLElement>("[data-reveal]");
            if (elements.length === 0) return;

            gsap.from(elements, {
                opacity: 0,
                y: 100,
                duration: 1,
                ease: "power3.out",
                stagger: 0.1,
                clearProps: "transform,opacity",
                scrollTrigger: {
                    trigger: container,
                    start: "top 85%",
                    toggleActions: "play none none none",
                    once: true,
                },
            });
        }, container);

        return () => {
            ctx.revert();
        };
    }, [containerRef]);
}
