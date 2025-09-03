import { ScrollTrigger, ScrollSmoother, SplitText } from "gsap/all"
import { gsap } from "gsap"
import Hero from "./sections/Hero"

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText)

function App() {

  return (
    <>
      <Hero/>
    </>
  )
}

export default App
