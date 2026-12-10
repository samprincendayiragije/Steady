// import { useState } from "react"

export default function Hero () {
    // const [page, setpage]=useState("Home")
    return (
        <section className="w-full pt-20 h-screen grid-cols-2 grid">
            <div className="pt-10">
                <h1 className="text-green-200 bg-green-600/30 w-70 rounded-2xl pl-5 py-1"> ✔ 1st free 2 weeks of experience</h1>

            <p className="text-5xl font-semibold py-5 text-white">
                Steady is a complete business financial management through <br /> debt-tracking and management  all done inside WhatsApp
            </p>

            <div className="text-white w-120 px-5 space-x-3 py-3 mt-5  grid grid-cols-2">
                <button className="bg-green-700/80 hover:bg-green-500 hover:text-black duration-200 cursor-pointer py-3 rounded-lg font-semibold">Start on  Whatsapp</button>
                <button className="border">See how it works &nbsp;&nbsp; <b>{"->"}</b></button>
            </div>
            </div>

            <div className="flex  items-center flex-col">
                
                <div>
                    <p className="text-white text-center py-5">scan the code to start</p>
                <div className=" w-100 m-auto h-100 bg-[url('/qr-website.png')] bg-cover bg-center cursor-none" />
                </div>
            </div>
        </section>
    )
}