// import { Trees } from "lucide-react"
export default function Navbar() {
  const navlinks = ["Home", "Features", "Pricing", "FAQ", "Contact"];
  return (
    <nav className="w-300 backdrop-blur-lg bg-black/30 fixed text-white h-15 flex justify-between items-center border-1 border-white/20 px-6 rounded-2xl py-5">
      <div className="flex space-x-2">
        {/* <Trees /> */}
        <img src="/icon.png" className="rounded-full w-10" alt="" />
        <h1 className="font-bold bg-gradient-to-r bg-clip-text text-transparent bg-green-500 to-white text-2xl">
          Steady
        </h1>
      </div>
      <ul className="text-white/50 flex space-x-3 items-center">
        {navlinks.map((link, key) => {
          return (
            <li
              key={key}
              className="hover:text-white duration-200 cursor-pointer"
            >
              {link}
            </li>
          );
        })}

        <button className="w-40 py-1 ml-10 text-white bg-green-600 font-semibold rounded-lg hover:scale-95 duration-300 cursor-pointer">
          BOOK A DEMO
        </button>
      </ul>
    </nav>
  );
}
