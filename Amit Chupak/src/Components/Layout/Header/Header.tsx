import { useEffect, useRef } from "react";
import "./Header.css";

export function Header() {
    const parallaxBgRef = useRef<HTMLDivElement>(null);
    const parallaxLayer1Ref = useRef<HTMLDivElement>(null);
    const parallaxLayer2Ref = useRef<HTMLDivElement>(null);
    const parallaxLayer3Ref = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const overlayRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!headerRef.current) return;

            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollY = window.scrollY;
                    const headerRect = headerRef.current!.getBoundingClientRect();
                    const windowHeight = window.innerHeight;
                    
                    // Calculate scroll progress through the header (0 to 1)
                    // When header is fully visible at top: progress = 0
                    // When header is scrolled past: progress = 1+
                    const headerTop = headerRect.top;
                    const headerHeight = headerRect.height;
                    const scrollProgress = Math.max(0, Math.min(1, (windowHeight - headerTop) / (windowHeight + headerHeight)));
                    
                    // More dramatic speed differences for better parallax effect
                    const speed1 = 0.2; // Background - very slow
                    const speed2 = 0.5; // Layer 1
                    const speed3 = 0.8; // Layer 2
                    const speed4 = 1.2; // Layer 3 - fastest
                    const titleSpeed = 0.15; // Title - slowest

                    // Calculate offsets with more dramatic differences
                    const maxOffset = 300; // Maximum parallax offset
                    const offset1 = scrollY * speed1;
                    const offset2 = scrollY * speed2;
                    const offset3 = scrollY * speed3;
                    const offset4 = scrollY * speed4;
                    const titleOffset = scrollY * titleSpeed;

                    // Scale effects based on scroll progress
                    const scale1 = 1 + (scrollProgress * 0.3); // Background scales up
                    const scale2 = 1 + (scrollProgress * 0.15);
                    const scale3 = 1 + (scrollProgress * 0.1);
                    const titleScale = 1 - (scrollProgress * 0.1); // Title scales down slightly

                    // Rotation effects for more dynamic feel
                    const rotation1 = scrollProgress * 5; // Degrees
                    const rotation2 = scrollProgress * -3;
                    const rotation3 = scrollProgress * 7;

                    // Opacity changes
                    const overlayOpacity = 0.6 + (scrollProgress * 0.3); // Gets darker as you scroll
                    const titleOpacity = 1 - (scrollProgress * 0.2); // Title fades slightly

                    // Apply transforms with all effects using translate3d for GPU acceleration
                    if (parallaxBgRef.current) {
                        parallaxBgRef.current.style.transform = 
                            `translate3d(0, ${offset1}px, 0) scale(${scale1}) rotate(${rotation1}deg)`;
                    }
                    if (parallaxLayer1Ref.current) {
                        parallaxLayer1Ref.current.style.transform = 
                            `translate3d(0, ${offset2}px, 0) scale(${scale2}) rotate(${rotation2}deg)`;
                    }
                    if (parallaxLayer2Ref.current) {
                        parallaxLayer2Ref.current.style.transform = 
                            `translate3d(0, ${offset3}px, 0) scale(${scale3}) rotate(${rotation3}deg)`;
                    }
                    if (parallaxLayer3Ref.current) {
                        parallaxLayer3Ref.current.style.transform = 
                            `translate3d(0, ${offset4}px, 0)`;
                    }
                    if (titleRef.current) {
                        titleRef.current.style.transform = 
                            `translate3d(0, ${titleOffset}px, 0) scale(${titleScale})`;
                        titleRef.current.style.opacity = `${titleOpacity}`;
                    }
                    if (overlayRef.current) {
                        overlayRef.current.style.opacity = `${overlayOpacity}`;
                    }

                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll(); // Initial call

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div className="Header" ref={headerRef}>
            {/* Background layer - slowest */}
            <div className="parallax-background" ref={parallaxBgRef}></div>
            
            {/* Floating geometric shapes - different speeds */}
            <div className="parallax-layer layer-1" ref={parallaxLayer1Ref}>
                <div className="shape shape-1"></div>
                <div className="shape shape-2"></div>
                <div className="shape shape-3"></div>
            </div>
            
            <div className="parallax-layer layer-2" ref={parallaxLayer2Ref}>
                <div className="shape shape-4"></div>
                <div className="shape shape-5"></div>
            </div>
            
            <div className="parallax-layer layer-3" ref={parallaxLayer3Ref}>
                <div className="particle particle-1"></div>
                <div className="particle particle-2"></div>
                <div className="particle particle-3"></div>
                <div className="particle particle-4"></div>
                <div className="particle particle-5"></div>
            </div>

            {/* Gradient overlay with dynamic opacity */}
            <div className="header-overlay" ref={overlayRef}></div>
            
            {/* Title with parallax */}
            <h1 className="header-title" ref={titleRef}>Cryptonite</h1>
        </div>
    );
}
