import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import beef_ball from '../assets/bags/Rifkus_beef_ball.png'
import chicken_rings from '../assets/bags/Rifkus_chicken_rings.png'
import ketchup from '../assets/bags/Rifkus_ketchup.png'
import peanut_ball from '../assets/bags/Rifkus_peanut_ball.png'
import pizza_rings from '../assets/bags/Rifkus_pizza_rings.png'
import three_cheese from '../assets/bags/Rifkus_three_cheese.png'
import chilli_lemon from '../assets/bags/Rifkus_hadil_bag.png'
// corner images
import beef from '../assets/consumptions/beef.png'
import chicken from '../assets/consumptions/chicken.png'
import ketchup_bottle from '../assets/consumptions/ketchup.png'
import peanut from '../assets/consumptions/peanut.png'
import pizza from '../assets/consumptions/pizza.png'
import cheese from '../assets/consumptions/cheese.png'
import chilliXlemon from '../assets/consumptions/chilli_lemon.png'

gsap.registerPlugin(ScrollTrigger);

const Flavors = () => {
  const containerRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const titleRef = useRef(null);
  const topCornerRef = useRef(null);
  const bottomCornerRef = useRef(null);
  const floatingAnimationsRef = useRef([]); 

  const flavors = [
    {
      id: 1,
      name: "Beef & Cheddar",
      image: beef_ball,
      cornerImage: beef,
      color: "#7E40A0",
      tagline: "Bold & Meaty",
      description: "Smokey beef meets cheddar cheese"
    },
    {
      id: 2,
      name: "Chicken",
      image: chicken_rings,
      cornerImage: chicken,
      color: "#1E1E1E",
      tagline: "Grilled Delight",
      description: "Golden rings of chicken goodness"
    },
    {
      id: 3,
      name: "Ketchup",
      image: ketchup,
      cornerImage: ketchup_bottle,
      color: "#B93837",
      tagline: "Classic Taste",
      description: "Ketchup, the classic, the best"
    },
    {
      id: 4,
      name: "Peanut",
      image: peanut_ball,
      cornerImage: peanut,
      color: "#B74948",
      tagline: "Nutty Crunch",
      description: "Crunchy peanut perfection"
    },
    {
      id: 5,
      name: "Pizza",
      image: pizza_rings,
      cornerImage: pizza,
      color: "#3F91B0",
      tagline: "Italian Inspired",
      description: "A slice of pizza in every bite"
    },
    {
      id: 6,
      name: "Three Cheese",
      image: three_cheese,
      cornerImage: cheese,
      color: "#C9A64C",
      tagline: "Cheesy Trio",
      description: "Three times the cheesy flavor"
    }, 
    {
      id: 7,
      name: "Chilli X Lemon",
      image: chilli_lemon,
      cornerImage: chilliXlemon,
      color: "#2F2F2E",
      tagline: "Spicy Freshness",
      description: "Taste the zest, feel the heat"
    }
  ];

  useEffect(() => {
    const container = containerRef.current;
    const scrollContainer = scrollContainerRef.current;
    const title = titleRef.current;
    const topCorner = topCornerRef.current;
    const bottomCorner = bottomCornerRef.current;

    if (!container || !scrollContainer || !title || !topCorner || !bottomCorner) return;

    floatingAnimationsRef.current.forEach(anim => anim.kill());
    floatingAnimationsRef.current = [];

    const totalWidth = scrollContainer.scrollWidth - window.innerWidth;
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: () => `+=${totalWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      }
    });

    tl.to(scrollContainer, {
      x: -totalWidth,
      ease: "none"
    });

    gsap.fromTo(title, {
      y: 50,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 1,
      scrollTrigger: {
        trigger: container,
        start: "top center",
        end: "top top",
        scrub: 1
      }
    });

    gsap.set([topCorner, bottomCorner], { 
      opacity: 0, 
      scale: 0,
      x: 0,
      y: 0
    });

    flavors.forEach((flavor, index) => {
      const card = container.querySelector(`[data-flavor="${flavor.id}"]`);
      const text = card?.querySelector('.flavor-text');
      
      if (card && text) {
        gsap.set(text.children, { opacity: 0, x: 50, y: 30 });
        gsap.to(text.children, {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          delay: 0.2, 
          scrollTrigger: {
            trigger: card,
            start: "left 60%",
            end: "left 40%",
            toggleActions: "play none none reverse",
            containerAnimation: tl
          }
        });
      }
    });

    const createFloatingAnimation = () => {
      const topFloating = gsap.to(topCorner, {
        y: "+=15",
        x: "+=8",
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true 
      });

      const bottomFloating = gsap.to(bottomCorner, {
        y: "-=12",
        x: "+=10",
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1,
        paused: true 
      });

      floatingAnimationsRef.current = [topFloating, bottomFloating];
    };

    createFloatingAnimation();

    flavors.forEach((flavor, index) => {
      const card = container.querySelector(`[data-flavor="${flavor.id}"]`);
      
      ScrollTrigger.create({
        trigger: card,
        start: "left 60%",
        end: "right 40%",
        containerAnimation: tl,
        onEnter: () => {
          gsap.to(container, {
            background: `linear-gradient(135deg, ${flavor.color} 0%, ${flavor.color}dd 100%)`,
            duration: 1,
            ease: "power2.out"
          });

          floatingAnimationsRef.current.forEach(anim => anim.pause());
          
          const timeline = gsap.timeline();

          timeline.to([topCorner, bottomCorner], {
            opacity: 0,
            scale: 0.7,
            duration: 0.4,
            ease: "power2.inOut"
          })
          .to(topCorner, {
            x: 0,
            y: 0,
            duration: 0.4,
            ease: "power2.inOut"
          }, 0)
          .to(bottomCorner, {
            x: 0,
            y: 0,
            duration: 0.4,
            ease: "power2.inOut"
          }, 0)

          .call(() => {
            const topImg = topCorner.querySelector('img');
            const bottomImg = bottomCorner.querySelector('img');
            if (topImg && bottomImg) {
              topImg.src = flavor.cornerImage;
              bottomImg.src = flavor.cornerImage;
            }
          })
          .to(topCorner, {
            opacity: 0.85,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.4)"
          }, "+=0.1")
          .to(bottomCorner, {
            opacity: 0.85,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.4)"
          }, "-=0.5")
          .call(() => {
            floatingAnimationsRef.current.forEach(anim => {
              anim.restart();
              anim.play();
            });
          }, null, "+=0.3");
        },
        onEnterBack: () => {
          gsap.to(container, {
            background: `linear-gradient(135deg, ${flavor.color} 0%, ${flavor.color}dd 100%)`,
            duration: 1,
            ease: "power2.out"
          });

          floatingAnimationsRef.current.forEach(anim => anim.pause());
          
          const timeline = gsap.timeline();
          
          timeline.to([topCorner, bottomCorner], {
            opacity: 0,
            scale: 0.7,
            duration: 0.4,
            ease: "power2.inOut"
          })
          .to(topCorner, {
            x: 0,
            y: 0,
            duration: 0.4,
            ease: "power2.inOut"
          }, 0)
          .to(bottomCorner, {
            x: 0,
            y: 0,
            duration: 0.4,
            ease: "power2.inOut"
          }, 0)
          .call(() => {
            const topImg = topCorner.querySelector('img');
            const bottomImg = bottomCorner.querySelector('img');
            if (topImg && bottomImg) {
              topImg.src = flavor.cornerImage;
              bottomImg.src = flavor.cornerImage;
            }
          })
          .to(topCorner, {
            opacity: 0.85,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.4)"
          }, "+=0.1")
          .to(bottomCorner, {
            opacity: 0.85,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.4)"
          }, "-=0.5")
          .call(() => {
            floatingAnimationsRef.current.forEach(anim => {
              anim.restart();
              anim.play();
            });
          }, null, "+=0.3");
        },
        onLeave: () => {
          if (index === flavors.length - 1) {
            floatingAnimationsRef.current.forEach(anim => anim.pause());
            gsap.to([topCorner, bottomCorner], {
              opacity: 0,
              scale: 0.7,
              x: 0,
              y: 0,
              duration: 0.6,
              ease: "power2.inOut"
            });
          }
        },
        onLeaveBack: () => {
          if (index === 0) {
            floatingAnimationsRef.current.forEach(anim => anim.pause());
            gsap.to([topCorner, bottomCorner], {
              opacity: 0,
              scale: 0.7,
              x: 0,
              y: 0,
              duration: 0.4,
              ease: "power2.inOut"
            });
          }
        }
      });
    });

    flavors.forEach((flavor, index) => {
      const image = container.querySelector(`[data-flavor="${flavor.id}"] .flavor-image img`);
      if (image) {
        gsap.to(image, {
          y: -15,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut",
          delay: index * 0.5
        });
      }
    });

    return () => {
      floatingAnimationsRef.current.forEach(anim => anim.kill());
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full overflow-hidden bg-[#0a0a0a]"
    >
      {/* Corner Images */}
      <div 
        ref={topCornerRef}
        className="fixed top-8 left-10 z-30 pointer-events-none"
      >
        <img
          src={beef} 
          alt="Flavor ingredient"
          className="w-24 md:w-32 lg:w-40 h-auto"
          style={{
            filter: 'drop-shadow(0 12px 25px rgba(0,0,0,0.5))',
            transform: 'rotate(-15deg)'
          }}
        />
      </div>

      <div 
        ref={bottomCornerRef}
        className="fixed bottom-8 -left-22 z-30 pointer-events-none"
      >
        <img
          src={beef} 
          alt="Flavor ingredient"
          className="w-40 md:w-48 lg:w-60 h-auto"
          style={{
            filter: 'drop-shadow(0 12px 25px rgba(0,0,0,0.5))',
            transform: 'rotate(25deg) scaleX(-1)'
          }}
        />
      </div>

      {/* Main Title */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-40">
        <h2 
          ref={titleRef}
          className="text-6xl md:text-8xl font-black text-center"
        >
          <span className="text-white drop-shadow-2xl">
            FLAVORS
          </span>
        </h2>
        <p className="text-center text-white/90 text-xl mt-4 font-medium">
          Discover Our Delicious Collection
        </p>
      </div>

      {/* Horizontal Scroll Container */}
      <div 
        ref={scrollContainerRef}
        className="flex items-center h-screen pt-40"
        style={{ width: `${flavors.length * 100}vw` }}
      >
        {flavors.map((flavor, index) => (
          <div
            key={flavor.id}
            data-flavor={flavor.id}
            className="w-screen h-full flex items-center justify-center px-20 relative"
          >
            <div className="flex items-center gap-32 max-w-7xl w-full">
              {/* Bag Image - Always Visible */}
              <div className="flavor-image flex-shrink-0">
                <img
                  src={flavor.image}
                  alt={flavor.name}
                  className="w-96 h-auto object-contain"
                />
              </div>

              {/* Text Content - Animated */}
              <div className="flavor-text space-y-8 max-w-lg">
                <div className="rounded-full bg-white/90 backdrop-blur-sm font-semibold text-lg shadow-lg px-3 py-3 w-[8vw] " >
                  <span className="block text-center" style={{ color: flavor.color }}>
                    {flavor.tagline}
                  </span>
                </div>

                <h3 className="text-8xl font-black leading-tight text-white drop-shadow-xl">
                  {flavor.name}
                </h3>
                
                <p className="text-2xl text-white/90 font-medium leading-relaxed">
                  {flavor.description}
                </p>                
              </div>
            </div>

            {/* Flavor Number */}
            <div className="absolute top-10 right-10">
              <span className="text-9xl font-black text-white/10">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Flavors;