import { FaHtml5, FaCss3Alt, FaJs, FaSass, FaReact, FaPython } from "react-icons/fa6";
import { SiNextdotjs, SiFramer, SiTypescript } from "react-icons/si";
import Lines from "../base/Lines";
import Button from "../base/Button";
import Points from "../base/Points";
import { RefObject, use, useEffect, useRef, useState } from "react";
import useCountUp from "@/hooks/useCountUp"
import useDimension from "@/hooks/useDimension";
import { useTransform, motion, MotionValue, useScroll } from "framer-motion";

const about = [
    "19 years old",
    "Russia (Tyumen)",
    "Funny developer :)"
]

const experience = [
    {
        value: 2,
        text: "years in web"
    },
    {
        value: 10,
        text: "pet-projects"
    },
    {
        value: 100,
        text: "educational projects"
    }
]

export default function About(props: any) {
    const {
        ref,
        progress
    } = props



    const paths = useRef<SVGPathElement[] | any[]>([])
    const [step, setStep] = useState(0)
    const { width, height } = useDimension()
    const stopFlag = useRef(false)

    const videoX = useTransform(progress, [0, 1], [-200, 0])
    const rotateTitle = useTransform(progress, [0, 1], [-35, 0])

    const opacity = useTransform(progress, [0, 1], [0, 1])
    const iconsY = useTransform(progress, [0, 1], [-100, 0]) 

    useEffect(() => {
        if (!paths.current) return

        const id = setTimeout(() => {
            setStep(step - 1)

            paths.current.forEach((path, _) => {
                path.setAttribute("stroke-dashoffset", step.toString())
            })     
        }, 50)
    }, [step])  

    useEffect(() => {
        if (!width || !height) return
        if (width >= 1140 && width <= 1440 && !stopFlag.current) {
             paths.current[2]
                .setAttribute("d", `
                    M200 0
                    Q50 50 0 140
                    L20 135
                    L0 140
                    L2 120
                `)
            paths.current[0]
                .setAttribute("d", `
                    M100 0 
                    Q0 100 100 200
                    L87 197
                    L100 200
                    L97 187     
                `)
            paths.current[1]
                .setAttribute("d", `
                    M35 0
                    L35 600  
                `)
            stopFlag.current = true
        } 

        if (width > 1440) stopFlag.current = false
    }, [width, height])


    return (
        <main ref={ref} id="about" className="z-4 relative h-screen bg-black py-[42px] max-tablet:h-full">
            <div className="z-3 relative flex h-full px-[62px] justify-center items-center gap-x-[24px]
                max-tablet:flex-col max-mob:px-[32px]
            ">
                <div className="z-1 relative flex w-full max-dev:flex-col max-dev:gap-y-[14px]
                    max-tablet:items-center 
                ">
                    <motion.div 
                        className="flex justify-center items-center w-[400px] h-[400px] rounded-[8px]
                        overflow-hidden max-tablet:mb-[24px] max-dev:w-[500px] max-dev:h-[400px] 
                        max-mob:w-[300px]"
                        style={{
                            x: videoX
                        }}
                    >
                        <video 
                            className="w-full"
                            src="../videos/me.mp4"
                            loop
                            autoPlay
                            muted
                        >
                        </video>
                    </motion.div>

                    <div className="flex flex-col justify-center gap-y-[24px] text-nowrap ml-[24px]
                        max-tablet:items-center max-tablet:flex-row max-tablet:gap-x-[24px]
                        max-tablet:ml-0
                        max-custom-mob:flex-col max-custom-mob:mt-[20px]
                    ">
                        <Button word={about[0]} hasLine={false}>
                            {(textNode: React.ReactNode) => {
                                return (
                                    <motion.div 
                                        className="relative flex bg-white text-black 
                                        cursor-default"
                                        style={{
                                            rotate: rotateTitle.get() * -1 
                                        }}
                                    >
                                        <span className="flex p-[6px]">
                                            {textNode}
                                        </span>
                                        <Points size={3} color="black" padding={3}/>
                                    </motion.div>
                                )
                            }}
                        </Button> 
                        <Button word={about[1]} hasLine={false}>
                            {(textNode: React.ReactNode) => {
                                return (
                                    <motion.div className="relative flex bg-white text-black 
                                        cursor-default"
                                        style={{
                                            rotate: rotateTitle
                                        }}
                                    >
                                        <span className="p-[6px]">
                                            {textNode}
                                        </span>
                                        <Points size={3} color="black" padding={3}/>
                                    </motion.div>
                                )
                            }}
                        </Button> 
                        <Button word={about[2]} hasLine={false}>
                            {(textNode: React.ReactNode) => {
                                return (
                                    <motion.div className="relative flex bg-white text-black 
                                        cursor-default"
                                        style={{
                                            rotate: rotateTitle.get() * -1 
                                        }}
                                    >
                                        <span className="p-[6px]">
                                            {textNode}
                                        </span>
                                        <Points size={3} color="black" padding={3}/>
                                    </motion.div>
                                )
                            }}
                        </Button> 
                    </div>
                </div>
                
                <div className="flex flex-col items-start gap-y-[24px] w-full max-w-[50%] mt-[-200px]
                    max-dev:flex-row max-dev:mt-[-60px] max-tablet:mt-[50px] max-tablet:flex-col 
                    max-tablet:items-center max-tablet:max-w-full
                ">
                    <h1 className="relative border-[1px] border-white rounded-[6px] px-[12px] py-[6px] text-[clamp(22px,5vw,52px)] mb-[-20px]">
                        My
                        <span className="ml-[10px] text-purple-400">Stack</span>
                        <Points size={3} color="white" padding={5}/>
                    </h1> 
                    <svg className="translate-x-[-120px] w-[100px] h-[200px] overflow-visible  
                         max-dev:w-[220px] max-dev:translate-x-[-50px] max-dev:translate-y-[100px]
                         max-dev:rotate-[-45deg] max-tablet:translate-x-[-230px] max-tablet:translate-y-[-100px]
                         max-tablet:absolute
                    " fill="none">
                        <path 
                            ref={el => { paths.current[0] = el }}
                            d={`
                                M100 0 
                                Q0 100 100 200
                                L87 197
                                L100 200
                                L97 187   
                            `} 
                            strokeWidth={2} 
                            stroke="yellow"
                            strokeDasharray="10 4"
                            >

                        </path>
                    </svg>

                    <div className="relative flex w-full 
                        max-dev:mt-[60px] max-tablet:justify-center
                    ">
                        <svg className="flex w-full max-dev:w-[100px] max-dev:h-[600px]
                            max-tablet:h-[100px] max-tablet:w-[500px] max-tablet:absolute
                            max-mob:hidden
                        " fill="none">
                            <path 
                                ref={el => { paths.current[1] = el }}
                                d={`
                                    M0 0
                                    L700 0
                                `} 
                                strokeWidth={2} 
                                stroke="yellow"
                                strokeDasharray="10 4"
                            >

                            </path>
                        </svg>
                        <motion.ul className="z-1 absolute top-[-30px] grid grid-cols-[repeat(8,75px)] 
                            gap-x-[16px] gap-y-[12px] w-full h-[100px] max-dev:flex max-dev:flex-col 
                            max-tablet:flex-row max-tablet:justify-center max-tablet:relative
                            max-mob:grid max-mob:grid-cols-[repeat(4,75px)]
                        "
                            style={{
                                opacity: opacity,
                                y: iconsY
                            }}
                        >
                            <li className="flex w-[70px] h-[70px] shrink-0">
                                <FaHtml5 title="HTML" color="orange" className="w-full h-full bg-black"/>
                            </li>   
                            <li className="flex w-[70px] h-[70px] shrink-0">
                                <FaCss3Alt title="CSS" color="#059fff" className="w-full h-full bg-black"/>
                            </li>   
                            <li className="flex w-[70px] h-[70px] shrink-0">
                                <FaJs title="JavaScript" color="yellow" className="w-full h-full bg-black"/>
                            </li>   
                            <li className="flex w-[70px] h-[70px] shrink-0">
                                <FaSass title="Sass" color="#ff3867" className="w-full h-full bg-black"/>
                            </li>   
                            <li className="flex w-[70px] h-[70px] shrink-0">
                                 <FaReact title="React" color="#0081d1" className="w-full h-full bg-black"/>
                            </li>   
                            <li className="flex justify-center w-[70px] h-[70px] bg-white rounded-[50%] shrink-0 
                                max-tablet:w-[50px] max-tablet:h-[50px] max-tablet:translate-y-[8px]
                            ">
                                <SiNextdotjs title="Next.js" color="black" className="w-full h-full"/>
                            </li>   
                            <li className="flex w-[70px] h-[70px] shrink-0">
                                <SiFramer title="Framer Motion" color="#9933cc" className="w-full h-full bg-black"/>
                            </li>  
                            <li className="flex w-[65px] h-[65px] shrink-0">
                                <SiTypescript title="TypeScript" className="w-full h-full bg-black" color="#3178C6" />
                            </li>  
                        
                        </motion.ul>
                        <svg className="absolute left-[80%] bottom-[-200px] flex w-[200px] h-[300px]
                            max-dev:left-[-200px] max-dev:bottom-[30px] max-dev:w-[200px]
                            max-dev:h-[200px] max-tablet:hidden
                        " fill="none">
                            <path 
                                ref={el => { paths.current[2] = el }}
                                d={`
                                    M0 0
                                    Q200 150 0 250
                                    L17 250
                                    L0 250
                                    L8 236
                                `}
                                strokeWidth="2" 
                                stroke="yellow"
                                strokeDasharray="10 4"
                            >

                            </path>
                        </svg>  
                    </div>             
                </div> 

                <aside className="absolute bottom-[80px] pl-[120px] flex gap-x-[clamp(18px,2vw,44px)] w-full max-w-[75%]
                    max-custom-dev:bottom-[40px]
                    max-custom-dev:flex-col max-custom-dev:max-w-[5%] max-custom-dev:gap-y-[44px]
                    max-tablet:relative max-tablet:mt-[62px] max-tablet:flex-row
                    max-tablet:max-w-full max-tablet:pl-0 max-mob:mt-[140px]
                ">
                    {experience.map(({text, value}, i) => {
                        return (
                            <Value text={text} title={value}/>
                        )
                    })}
                </aside> 
            </div>

            <Lines />
        </main>
    )
}

function Value(props: any) {
    const {
        text,
        title
    } = props

    const [ref, value]: any = useCountUp(+title, 2200)
    
    return (
        <div className="relative flex items-center gap-x-[12px] w-full min-w-[400px]
            max-tablet:min-w-0 max-tablet:flex-col max-tablet:text-center
        ">
            <span ref={ref} className="absolute right-[105%] flex text-[#cb2821] text-[clamp(42px,5vw,62px)] 
            max-tablet:relative max-tablet:right-0
            ">
                {value + '+'}
                <span className="line absolute bottom-[18px] w-full h-[4px] rounded-[10px] bg-[#4d4d4d]"/>
            </span>
            <p className="text-[clamp(16px,3vw,32px)]">
                {text}
            </p>
        </div>
    )
}