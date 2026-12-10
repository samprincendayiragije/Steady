import Navbar from "./components/navbar"
import Hero from "./sections/Hero"
import Intro from "./sections/Intro"
export default function App () {
  return (
    <div className = "bg-slate-950 flex  flex-col py-5 space-y-4 px-10 items-center">
      <Navbar />
      <Hero />
      <Intro />
    </div>
  )
}