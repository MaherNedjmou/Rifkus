import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import pizza from "../assets/bags/Rifkus_pizza_rings.png"
import three_cheese from "../assets/bags/Rifkus_three_cheese.png"
import chilli_lemon from "../assets/bags/Rifkus_hadil_bag.png"
import logo from "../assets/design/Rifkus_logo.png"
import bg from "../assets/design/bg.png"

const CTA = () => {
  const middleBagRef = useRef(null)
  const [showOverlay, setShowOverlay] = useState(false)

  useEffect(() => {
    if (middleBagRef.current) {
      gsap.fromTo(
        middleBagRef.current,
        { y: "-120vh", opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: middleBagRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          onComplete: () => {
            setTimeout(() => setShowOverlay(true), 800)
          },
        }
      )
    }
  }, [])

  return (
    <div className="relative flex justify-center items-center h-[70vh] overflow-hidden" style={{ backgroundImage: `url(${bg})`, backdropFilter: 'blur(5px)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      <div className="relative flex justify-center items-center">
        {/* Left Bag */}
        <motion.img
          src={pizza}
          alt="pizza"
          className="w-64 absolute -left-40"
          initial={{ rotate: -10, y: 20 }}
          animate={{ rotate: -10, y: 20 }}
        />

        {/* Middle Bag (GSAP entry + Framer Motion float) */}
        <motion.img
          ref={middleBagRef}
          src={chilli_lemon}
          alt="Chilli Lemon"
          className="w-72 relative z-10"
          animate={{ y: [-10, 10, -10] }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
        />

        {/* Right Bag */}
        <motion.img
          src={three_cheese}
          alt="Three Cheese"
          className="w-64 absolute -right-40"
          initial={{ rotate: 10, y: 20 }}
          animate={{ rotate: 10, y: 20 }}
        />
      </div>

      {/* Overlay with blur, logo and text */}
      {showOverlay && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 flex flex-col justify-center items-center bg-black/40 backdrop-blur-sm z-20"
        >
          {/* Logo */}
          <motion.img
            src={logo}
            alt="Rifkus Logo"
            className="w-48 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          />

          {/* Text */}
          <motion.p
            className="text-white text-3xl tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          >
            Available in shops
          </motion.p>
        </motion.div>
      )}
    </div>
  )
}

export default CTA
