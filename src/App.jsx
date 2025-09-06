import { ScrollTrigger, ScrollSmoother, SplitText } from "gsap/all"
import { gsap } from "gsap"
import Hero from "./sections/Hero"
import Flavors from "./sections/Flavors"
import CTA from "./sections/CTA"
import Footer from "./sections/Footer"

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText)

ScrollSmoother.create({
  wrapper: "#app",
  content: "#app",
  smooth: 2,
  effects: true,
})

ScrollTrigger.defaults({
  markers: false,
  fastScrollEnd: true,
  anticipatePin: 1
});


function App() {

  return (
    <main id="app">
      <Hero/>
      <Flavors/>
      <CTA/>
      <Footer/>
    </main>
  )
}

export default App
