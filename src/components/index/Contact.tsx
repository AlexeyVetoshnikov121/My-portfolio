import useDimension from "@/hooks/useDimension"
import { useEffect, useRef, useState } from "react"
import Magnetic from "../base/Magnetic"
import Link from "next/link"
import Button from "../base/Button"

const links = [
    "Home",
    "Works",
    "About",
    "Contact"
]

const inputs = [
    {
        title: "Your name",
        placeholder: "Vasya",
        type: "text"
    },
    {
        title: "Your country or city",
        placeholder: "Russia (Tyumen)",
        type: "text"
    },
    {
        title: "Your age",
        placeholder: "25",
        type: "number"
    },
    {
        title: "Add something if you want",
        placeholder: "...",
        type: "text"
    
    }
]

export default function Contact() {
    const line = useRef<SVGPathElement | null>(null)
    const [step, setStep] = useState(0)

     useEffect(() => {
        const id = setTimeout(() => {
            if (!line.current) return
            setStep(step - 1)

            line.current.setAttribute("stroke-dashoffset", step.toString())
        }, 50)
    }, [step]) 

    return (
        <footer id="contact" className="z-3 relative flex h-screen bg-[#141314] max-mob:flex-col 
            max-mob:h-full max-mob:py-[122px] max-mob:px-[42px]
        ">
            <div className="flex flex-col justify-center ml-[120px] max-custom-dev:ml-[80px] max-dev:ml-[42px] max-mob:ml-0
            ">
                <h1 className="text-[clamp(42px,6vw,82px)] max-mob:text-center">
                    Lets work <br/>together now!
                </h1>
                <aside className="flex items-center max-tablet:items-start pt-[24px] max-mob:justify-center">
                    <div className="relative flex flex-col gap-y-[24px] max-custom-dev:gap-y-[12px] 
                        max-mob:items-center max-mob:text-center max-mob:w-full
                    ">
                        <nav className="relative">
                            <h2 className="text-[clamp(16px,2vw,24px)] text-nowrap">You can leave your email addres here 
                                <span className="ml-[24px] text-[clamp(21px,3vw,34px)] uppercase text-yellow-300
                                    max-mob:hidden
                                ">
                                    Or
                                </span>
                            </h2>
                            <svg className="absolute right-[68px] top-[40px] flex w-[50px] h-[50px]
                                max-tablet:hidden
                                " 
                                fill="none"
                            >
                                <path
                                    stroke="yellow"
                                    strokeWidth={2}
                                    d={`
                                        M50 0
                                        Q40 40 0 50
                                    `}
                                >

                                </path>
                            </svg>
                        </nav>
                        <input 
                            className="w-full max-w-[400px] border-[1px] border-[#2b2b2b] text-white
                                outline-none py-[32px] pl-[12px] pr-[12px] rounded-[20px]
                                hover:border-white text-[clamp(14px,1.5vw,22px)]
                                max-dev:rounded-[8px] max-dev:py-[24px] max-custom-tablet:max-w-[300px]
                                max-mob:max-w-[70%]
                            "
                            maxLength={30}
                            type="text" 
                            placeholder="Enter your email..."
                        />
                        <div className="absolute bottom-[0px] left-0
                        ">
                            <Magnetic pos="absolute" coord={{ bottom: -140, left: 0 }} text="Send email!">
                                {(textNode) => {
                                    return (
                                        <button 
                                            className="flex justify-center items-center text-center text-white  
                                            bg-[#141314] border-[1px] border-[#4a464a] w-[120px] h-[120px] rounded-[50%] 
                                            text-[clamp(12px,2vw,14px)] cursor-pointer max-tablet:w-[100px] max-tablet:h-[100px]
                                            
                                        "
                                            type="submit"
                                        >
                                            {textNode}
                                        </button>
                                    )
                                }}
                            </Magnetic>
                        </div>
                    </div>
                    <svg className="pointer-events-none w-[300px] h-[300px] overflow-visible max-dev:overflow-hidden
                        max-dev:w-[200px] max-dev:translate-y-[16px] max-custom-tablet:w-0
                    " 
                    fill="none"
                    >
                        <path  
                            ref={line}
                            stroke="yellow"
                            strokeWidth={3}
                            strokeDasharray="10 4"
                            d={`
                                M20 80
                                L300 80
                                L300 -200
                                L500 -200
                            `}
                        >
                        </path>
                    </svg>
                </aside>
            </div>
            
            <div className="z-1 flex flex-col justify-center items-center w-[50%] max-mob:w-full">
                <form 
                    className="relative flex flex-col justify-center items-center w-full gap-y-[24px]
                    max-custom-dev:items-end max-custom-dev:pr-[82px] max-dev:gap-y-[12px] max-dev:pr-[42px]
                    max-custom-tablet:pr-[12px] max-mob:items-center max-mob:pr-0
                "      
                    noValidate
                >
                    <h1 className="text-[clamp(18px,2vw,42px)] text-center">Leave your info here :)</h1>

                        {inputs.map((input, i) => {
                            const { title, type, placeholder } = input
                            return (
                                <div className="flex flex-col gap-y-[4px] w-full max-w-[50%] max-custom-dev:max-w-[80%]
                                    max-dev:max-w-[90%] max-mob:max-w-full
                                ">
                                    <label htmlFor={`${title}`}>{title}</label>
                                    <input 
                                        className="w-full border-[1px] border-[#2b2b2b] text-white
                                            outline-none py-[32px] pl-[12px] pr-[12px] rounded-[20px]
                                            hover:border-white text-[clamp(14px,1.5vw,22px)] bg-[#141314]
                                            max-dev:rounded-[8px] max-dev:py-[24px]
                                        "
                                        style={{
                                            paddingBottom: i === inputs.length - 1 ? 160 : 32
                                        }}
                                        id={`${title}`}
                                        maxLength={50}
                                        type={type}
                                        placeholder={placeholder}
                                    />
                                    
                                </div> 
                            )
                        })}
                    
                    <div className="absolute bottom-0 left-0 max-custom-dev:left-[-140px] max-mob:left-[80%]
                        max-mob:bottom-[600px]
                    ">
                        <Magnetic pos="absolute" coord={{ bottom: 0, left: 0 }} text="Send result!">
                            {(textNode) => {
                                return (
                                    <button 
                                        className="flex justify-center items-center text-center text-white 
                                            bg-[#141314] border-[1px] border-[#4a464a] w-[180px] h-[180px] rounded-[50%] 
                                            text-[clamp(14px,1vw,18px)] cursor-pointer max-dev:w-[120px] max-dev:h-[120px] 
                                            "
                                        type="submit"
                                    >
                                        {textNode}
                                    </button>
                                )
                            }}
                        </Magnetic>
                    </div>
                </form>
            </div>
            
            <div className="absolute bottom-[20px] flex justify-between w-full gap-x-[24px]">
                <nav className="flex gap-x-[34px] ml-[62px] max-mob:ml-0 max-mob:gap-x-[16px]">
                    {links.map((link, i) => {
                        return (
                            <Button word={link}>
                                {(textNode) => {
                                    return (
                                        <a
                                            key={i}
                                            className="text-[clamp(12px,2vw,18px)]"
                                            href={`#${link.toLowerCase()}`}
                                        >
                                            {textNode}
                                        </a> 
                                    )
                                }}
                            
                            </Button>
                        
                        )
                    })}
                </nav>
                <h1 className="mr-[62px] max-mob:mr-[67px] text-[clamp(12px,2vw,18px)]">Code by Alex Vetoshnikov ❤</h1>
            </div>
        </footer>
    )
}