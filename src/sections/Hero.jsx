import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import hadil_bag from '../assets/bags/Rifkus_hadil_bag.png';
import chilli1 from '../assets/consumptions/chilli1.png';
import chilli2 from '../assets/consumptions/chilli2.png';
import lemon1 from '../assets/consumptions/lemon1.png';
import chip1 from '../assets/consumptions/chip1.png';
import chip2 from '../assets/consumptions/chip2.png';
import chip3 from '../assets/consumptions/chip3.png';
import chip4 from '../assets/consumptions/chip4.png';
import red_badge from '../assets/design/red_badge.png';
import fire from '../assets/gifs/fire.gif';


const Hero = () => {
  const fillerTextRef = useRef(null);
  const fillerRef = useRef(null);
  const titleRef = useRef(null);
  const bagRef = useRef(null);
  const containerRef = useRef(null);
  const fixedContentRef = useRef(null);
  const redBadgeRef = useRef(null);
  const chilli1Ref = useRef(null);
  const chilli2Ref = useRef(null);
  const lemon1Ref = useRef(null);
  const lemon2Ref = useRef(null);
  const chip1Ref = useRef(null);
  const chip2Ref = useRef(null);
  const chip3Ref = useRef(null);
  const chip4Ref = useRef(null);
  const chip5Ref = useRef(null);
  const chip6Ref = useRef(null);
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const blob3Ref = useRef(null);
  const blob4Ref = useRef(null);

  // Animate title + bag on load
  useEffect(() => {
    const titleElement = titleRef.current;
    const bagElement = bagRef.current;

    if (!titleElement || !bagElement) return;

    const text = titleElement.textContent;
    const words = text.split(' ');

    titleElement.innerHTML = '';
    const wordElements = words.map(word => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'word-span';
      wordSpan.style.display = 'inline-block';
      wordSpan.style.overflow = 'hidden';

      const chars = word.split('');
      chars.forEach(char => {
        const charSpan = document.createElement('span');
        charSpan.textContent = char;
        charSpan.style.display = 'inline-block';
        charSpan.style.transform = 'translateY(100%)';
        charSpan.style.opacity = '0';
        charSpan.className = 'char-span';
        wordSpan.appendChild(charSpan);
      });

      titleElement.appendChild(wordSpan);
      return wordSpan;
    });

    // Bag initial state
    bagElement.style.transform = 'scale(0) rotate(10deg)';
    bagElement.style.opacity = '0';

    // Animate text + bag
    const animateChars = () => {
      const allChars = titleElement.querySelectorAll('.char-span');

      allChars.forEach((char, index) => {
        setTimeout(() => {
          char.style.transition =
            'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
          char.style.transform = 'translateY(0)';
          char.style.opacity = '1';
        }, index * 80);
      });

      setTimeout(() => {
        bagElement.style.transition =
          'all 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        bagElement.style.transform = 'scale(1) rotate(0deg)';
        bagElement.style.opacity = '1';
      }, allChars.length * 80 + 400);
    };

    setTimeout(animateChars, 800);

    return () => {
      if (titleElement) {
        titleElement.innerHTML = text;
      }
    };
  }, []);

  useEffect(() => {
    if (fixedContentRef.current) {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=1000',
        pin: fixedContentRef.current,
        pinSpacing: true,
        scrub: false,
      });
    }

    // Red badge animation
    if (redBadgeRef.current) {
      gsap.set(redBadgeRef.current, {
        scale: 0,
        rotation: -15,
        opacity: 0,
      });

      gsap.to(redBadgeRef.current, {
        scale: 1,
        rotation: 8,
        opacity: 1,
        duration: 2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: fillerTextRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    }

    // Animate blobs
    const blobElements = [
      { ref: blob1Ref, speed: 0.5, rotation: 0.2 },
      { ref: blob2Ref, speed: -0.3, rotation: -0.15 },
      { ref: blob3Ref, speed: 0.4, rotation: 0.1 },
      { ref: blob4Ref, speed: -0.2, rotation: -0.25 },
    ];

    blobElements.forEach(({ ref, speed, rotation }) => {
      if (ref.current) {
        gsap.to(ref.current, {
          y: '+=30',
          x: '+=20',
          rotation: '+=360',
          duration: 15 + Math.random() * 10,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Scroll-based movement
        gsap.to(ref.current, {
          y: () => window.innerHeight * speed,
          rotation: () => 180 * rotation,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }
    });

    // Parallax ingredients
    const elements = [
      { ref: chilli1Ref, speed: 0.6, rotation: 0.2 },
      { ref: chilli2Ref, speed: -0.3, rotation: -0.05 },
      { ref: lemon1Ref, speed: 0.4, rotation: -0.08 },
      { ref: lemon2Ref, speed: -0.6, rotation: 0.28 },
    ];

    elements.forEach(({ ref, speed, rotation }) => {
      if (ref.current) {
        gsap.to(ref.current, {
          y: () => window.innerHeight * speed,
          rotation: () => 360 * rotation,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }
    });

    // Chips explosion
    const chipElements = [
      { ref: chip1Ref, direction: { x: -200*2, y: -150*2 }, rotation: 360, scale: 1.2*2 },
      { ref: chip2Ref, direction: { x: 200*2, y: -100*2 }, rotation: -360, scale: 0.8*2 },
      { ref: chip3Ref, direction: { x: -150*2, y: 120*2 }, rotation: 270, scale: 1.1*2 },
      { ref: chip4Ref, direction: { x: 180*2, y: 140*2 }, rotation: -270, scale: 0.9*2 },
      { ref: chip5Ref, direction: { x: -100*2, y: -200*2 }, rotation: 180, scale: 1.3*2 },
      { ref: chip6Ref, direction: { x: 120*2, y: -180*2 }, rotation: -180, scale: 0.7*2 },
    ];

    chipElements.forEach(({ ref, direction, rotation, scale }) => {
      if (ref.current) {
        gsap.set(ref.current, {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 0,
          opacity: 0,
        });

        gsap.to(ref.current, {
          x: direction.x,
          y: direction.y,
          rotation: rotation,
          scale: scale,
          opacity: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '+=1500',
            scrub: 2,
            invalidateOnRefresh: true,
          },
        });
      }
    });

    if (bagRef.current && fillerRef.current && fillerTextRef.current) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: fillerRef.current,
          start: "top 70%",
          end: "bottom top",
          scrub: true,
        },
      });

      tl.to(bagRef.current, {
        x: window.innerWidth * 0.1, 
        y: window.innerHeight * 0.6, 
        scale: 0.9,
        rotate: 15,
        ease: "power3.out",
      }).to(
        fillerTextRef.current,
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
        },
        "<0.2"
      );

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "top 70%",
        onEnterBack: () => {
          gsap.to(bagRef.current, {
            x: "50vw",
            y: "50vh",
            xPercent: -50,
            yPercent: -50,
            scale: 1,
            rotate: 0,
            duration: 0.8,
            ease: "power3.out",
          });
        }
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[150vh] bg-[#0a0a0a] overflow-x-hidden"
    >
      {/* Animated Blob Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Spicy Red Blob */}
        <div
          ref={blob1Ref}
          className="absolute w-96 h-96 rounded-full opacity-30 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #ff4444, #cc1111)',
            top: '10%',
            left: '15%',
            zIndex: 1,
          }}
        />

        {/* Fresh Green/Yellow Blob */}
        <div
          ref={blob2Ref}
          className="absolute w-80 h-80 rounded-full opacity-25 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #ffeb3b, #4caf50)',
            top: '20%',
            right: '10%',
            zIndex: 1,
          }}
        />

        {/* Charcoal Dark Blob */}
        <div
          ref={blob4Ref}
          className="absolute w-64 h-64 rounded-full opacity-20 blur-2xl"
          style={{
            background: 'radial-gradient(circle, #2c2c2c, #1a1a1a)',
            bottom: '15%',
            right: '25%',
            zIndex: 1,
          }}
        />

        {/* Additional smaller blobs for depth */}
        <div
          className="absolute w-48 h-48 rounded-full opacity-15 blur-2xl animate-pulse"
          style={{
            background: 'radial-gradient(circle, #ffeb3b, transparent)',
            top: '60%',
            left: '5%',
            zIndex: 1,
            animationDuration: '4s',
          }}
        />

        <div
          className="absolute w-56 h-56 rounded-full opacity-20 blur-3xl animate-pulse"
          style={{
            background: 'radial-gradient(circle, #ff4444, transparent)',
            top: '40%',
            right: '5%',
            zIndex: 1,
            animationDuration: '6s',
          }}
        />
      </div>

      {/* Pinned content */}
      <div
        ref={fixedContentRef}
        className="flex items-center justify-center h-screen w-full"
        style={{ zIndex: 50 }}
      >
        <div className="text-center relative">
          <h1
            ref={titleRef}
            className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8"
            style={{ letterSpacing: '0.02em', lineHeight: '0.9' }}
          >
            CHILLI X LEMON
          </h1>

          <img
            ref={bagRef}
            src={hadil_bag}
            alt="Hadil Bag"
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-w-80 md:max-w-lg lg:max-w-xl h-auto"
            style={{ zIndex: 20 }}
          />

          {/* Chips */}
          <img ref={chip1Ref} src={chip1} alt="" className="chip" />
          <img ref={chip2Ref} src={chip2} alt="" className="chip" />
          <img ref={chip3Ref} src={chip3} alt="" className="chip" />
          <img ref={chip4Ref} src={chip4} alt="" className="chip" />
          <img ref={chip5Ref} src={chip1} alt="" className="chip" />
          <img ref={chip6Ref} src={chip2} alt="" className="chip" />
        </div>
      </div>

      {/* Background ingredients */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Chilli peeking from top-left */}
        <img 
          ref={chilli1Ref}
          src={chilli2} 
          alt=""
          className="absolute w-32 md:w-40 lg:w-80 h-auto opacity-80"
          style={{
            top: '300px',
            left: '-30px',
            zIndex: 5,
            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.3))'
          }}
        />

        {/* Chilli peeking from bottom-right */}
        <img 
          ref={chilli2Ref}
          src={chilli1} 
          alt=""
          className="absolute w-28 md:w-36 lg:w-64 h-auto opacity-70"
          style={{
            bottom: '100px',
            right: '-35px',
            zIndex: 5,
            transform: 'scaleX(-1) rotate(25deg)',
            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.3))'
          }}
        />

        {/* Lemon peeking from top-right */}
        <img 
          ref={lemon1Ref}
          src={lemon1} 
          alt=""
          className="absolute w-24 md:w-32 lg:w-48 h-auto opacity-85"
          style={{
            top: '120px',
            right: '-50px',
            zIndex: 6,
            transform: 'rotate(-15deg)',
            filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.2))'
          }}
        />

        {/* Lemon peeking from bottom-left */}
        <img 
          ref={lemon2Ref}
          src={lemon1} 
          alt=""
          className="absolute w-20 md:w-28 lg:w-36 h-auto opacity-75"
          style={{
            bottom: '-180px',
            left: '-25px',
            zIndex: 6,
            transform: 'rotate(35deg)',
            filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.2))'
          }}
        />
        
        <img 
          src={fire} 
          alt="flames glow" 
          className="absolute bottom-0 left-1/2 w-[25rem] md:w-[35rem] lg:w-[45rem] h-auto -translate-x-1/2 pointer-events-none mix-blend-screen blur-[0.8rem] opacity-40"
        />
      </div>

      <div
        className="absolute left-30 right-30 inset-0 flex justify-between items-center px-10 pointer-events-none"
        style={{ zIndex: 10 }}
      >
        {/* Left Text */}
        <div className="text-left max-w-xs">
          <h3 className="text-lg md:text-2xl lg:text-3xl font-bold text-red-400 mb-2 opacity-80">
            SPICY
          </h3>
          <p className="text-sm md:text-[1.3rem] text-gray-300 opacity-70">
            Fiery heat that awakens your senses <br />
            and ignites your taste with every bite
          </p>
        </div>

        {/* Right Text */}
        <div className="text-right max-w-xs">
          <h3 className="text-lg md:text-2xl lg:text-3xl font-bold text-yellow-400 mb-2 opacity-80">
            ZESTY
          </h3>
          <p className="text-sm md:text-[1.3rem] text-gray-300 opacity-70">
            Fresh zest that tingles your tongue <br />
            and gives you a burst of sensation
          </p>
        </div>
      </div>


      <section
        ref={fillerRef}
        className="relative h-screen flex items-center justify-center bg-transparent"
      >
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-16 w-full">
          {/* Text left */}
          <div
            className="max-w-xl text-left opacity-0"
            ref={fillerTextRef}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-100 mb-6 relative">
              The Ultimate <span className="relative inline-block">
                New
                <img
                  ref={redBadgeRef}
                  src={red_badge}
                  alt=""
                  className="absolute -top-4 -right-0 w-16 h-16 md:w-2xl md:h-auto"
                  style={{ zIndex: -1 }}
                />
              </span> Flavors Fusion
            </h2>
            <p className="text-lg md:text-xl text-gray-300">
              Spicy and zesty !! our Chilli x Lemon chips deliver a flavor <br /> explosion that will leave you craving for more
            </p>
          </div>

          {/* Bag placeholder (bagRef animates here) */}
          <div className="relative w-[250px] h-[350px] md:w-[300px] md:h-[420px]" />
        </div>
      </section>


      <style jsx>{`
        .word-span {
          margin-right: 0.1em;
        }
        .char-span {
          transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .chip {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 15;
          width: 60px;
          height: auto;
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
        }
        .ingredient {
          position: absolute;
          z-index: 5;
          opacity: 0.8;
          filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.3));
        }
      `}</style>
    </div>
  );
};

export default Hero;