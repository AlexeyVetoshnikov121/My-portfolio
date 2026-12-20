import Button from "@/components/base/Button"
import Magnetic from "@/components/base/Magnetic"
import Points from "@/components/base/Points"
import { anim } from "@/hooks/anim"
import { AnimatePresence, motion, useSpring, useTransform } from "framer-motion"
import Image from "next/image"
import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"

const works = [
    "Fabric X",
    "Code by Dennis (Alex)",
    "Future Tech",
    "NFT"
]
const hrefs = [
    "https://github.com/AlexeyVetoshnikov121/Fabric-X.git",
    "https://github.com/AlexeyVetoshnikov121/Code-by-Alex.git",
    "https://github.com/AlexeyVetoshnikov121/Future-Tech.git",
    "https://github.com/AlexeyVetoshnikov121/NFT.git",
]
const images = [
    '/images/fabric.png',
    '/images/codebyalex.png',
    '/images/futureTech.png',
    '/images/NFT.png'
]
const info = [
    "This website is a single‑page landing page with a beautiful tab component and complex hover effects on the elements.",
    "I created a copy of the website (the main page) of the well‑known frontend developer Denis, who lives in the Netherlands. The website is a mix of interesting transitions and button components that are made using the magnet effect.",
    "One of my first works is a typical multi‑page website written in JavaScript, HTML, and SASS. The website is considered well‑adaptable because it uses rem + mixins + utils classes.",
    "The NFT website is also one of my first works, it uses JavaScript, HTML, and SASS, is very well‑designed, adaptive for mobile devices, lightweight, and simple."
]

export default function Tabs(props: any) {
    const {
        progress
    } = props

    const [index, setIndex] = useState(0)

    const slider = useRef<HTMLDivElement | null>(null)
    const tabs = useRef<HTMLDivElement[] | any[]>([])

    const [dragX, setDragX] = useState(0)
    const [dragging, setDragging] = useState(false)
    const startX = useRef(0)
    const width = useRef<number | undefined>(0)

    const container = useRef<HTMLDivElement | null>(null)

    // ----- slider
    const sliderY = useTransform(progress, [0, 1], [300, 0])
    const sliderRotate = useTransform(progress, [0, 1], [-25, 0])

    const sliderYSpring = useSpring(sliderY, { stiffness: 160, damping: 12 })
    const sliderRotateSpring = useSpring(sliderRotate, { stiffness: 160, damping: 12 })

    /// ----- text
    const textOpacity = useTransform(progress, [0, 1], [0, 1])
    //----- button
    const liveButtonY = useTransform(progress, [0, 1], [-160, 0])


    useEffect(() => {
        container.current?.querySelectorAll('.button').forEach((button: any, i: number) => {
            if (index === 0 && i === 0) {
                button.classList.add("disabled")
            } else if (index === 3 && i === 1) {
                button.classList.add("disabled")
            } else {
                button.classList.remove("disabled")
            }
            
        })
    }, [index])

    const shift = useMemo(() => {

        tabs.current.forEach((tab: HTMLElement, i: number) => {
            tab.classList.toggle("active", index === i)
        })

    }, [index])

    const updateIndex = (direction: number) => {
        if (index === 0 && direction === -1) return
        else if (index === 3 && direction === 1) return

        if (direction === 1) setIndex(index + 1)
        else if (direction === -1) setIndex(index - 1)
    }

    //ниже логика прокрутки слайдера через мышку

    const onDown = (e: PointerEvent) => {
        startX.current = e.clientX
        width.current = slider.current?.offsetWidth
        setDragging(true)
        slider.current?.setPointerCapture(e.pointerId) //чтобы мышка продолжала скроллить, даже если выйдет за контейнер
    }

    const onMove = (e: PointerEvent) => {
        if (!dragging) return

        setDragX(e.clientX - startX.current)
    }

    const onUp = () => {
        if (!dragging || !width.current) return;
        setDragging(false);
        const threshold = width.current * 0.2;     // протащили больше 20% ширины — листаем
        if (dragX < -threshold && index < works.length - 1) updateIndex(1);
        else if (dragX > threshold && index > 0) updateIndex(-1);
        setDragX(0);
    }

    const opacity = {
        enter: (i: number) => {
            return {
                opacity: index == i ? 1 : 0,
                translateY: index == i ? 0 : 60,
                transition: {
                    duration: 0.5
                }
            }
        }
    }
    
    return (
        <main className="z-2 relative flex flex-col justify-center items-center w-full gap-y-[12px] overflow-hidden"> 
            <div className="flex flex-col items-center">    
                <nav className="flex gap-x-[4px] mb-[102px] mt-[64px] w-full max-w-[50%] max-dev:gap-x-0
                    max-dev:mb-[82px] max-custom-tablet:max-w-[70%] max-tablet:max-w-[80%]
                    max-mob:max-w-[90%] max-mob:mb-[42px] max-mob:mt-[12px] max-mob:grid max-mob:grid-cols-[repeat(2,40%)]
                    max-mob:justify-center max-mob:gap-[24px]
                ">
                    {works.map((work, i) => {
                        return (
                            <div key={i} className="w-full">
                                <Tab i={i} setIndex={setIndex} work={work} tabs={tabs} progress={progress}/>
                            </div>
                        )
                    })}
                </nav>
                <aside className="flex justify-center items-start gap-x-[68px] gap-y-[24px] w-full px-[82px]
                    max-dev:px-[42px] max-dev:flex-col max-dev:items-center
                    max-custom-tablet:gap-x-[32px] max-tablet:px-[0]
                ">
                    <motion.div className="flex flex-col items-center gap-y-[24px] w-[100%]
                        max-custom-tablet:gap-y-[12px] 
                    "
                        style={{
                            y: sliderYSpring,
                            rotate: sliderRotateSpring,
                        }}
                    >
                        <div ref={slider} className="no-scroll flex w-full gap-x-[18px] rounded-[12px] 
                            overflow-x-scroll border-[1px] border-[#15171a] bg-[#151719] max-custom-tablet:rounded-[6px] 
                            max-dev:w-[80%]"
                            onPointerUp={onUp}
                            onPointerMove={() => onMove}
                            onPointerDown={() => onDown}
                            style={{
                                cursor: dragging ? "grabbing" : "grab"
                            }}
                        >
                            <div className="relative flex"
                                style={{
                                    transform: `translateX(calc(${-index * 100}% + ${dragX}px))`,
                                    transition: dragging ? "none" : "transform 0.5s ease",
                                }}
                            >
                                {[...Array(4)].map((_, i) => {
                                    return (
                                        <div key={i} className="select-none pointer-events-none no-scroll min-w-[100%] overflow-hidden">
                                            <Image 
                                                className="h-full w-full select-none object-cover"
                                                alt=""
                                                src={`${images[i]}`}
                                                width={2000}
                                                height={100}
                                            />
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                        <nav ref={container} className="flex gap-x-[12px] max-custom-tablet:gap-x-[6px]">
                            <div className="button button-slide flex shrink-0 justify-center items-center border-[1px]      border-[#4b4d4b] rounded-[50%] w-[40px] h-[40px] max-custom-tablet:w-[28px] max-custom-tablet:h-[28px]"
                                onClick={() => updateIndex(-1)}
                            >
                                <svg 
                                    className="w-[23px] rotate-[180deg] pointer-events-none max-custom-tablet:w-[16px]" 
                                    viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#4b4d4b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                </svg>
                            </div>
                            <div className="button button-slide flex shrink-0 justify-center items-center border-[1px] border-[#4b4d4b] rounded-[50%] w-[40px] h-[40px] max-custom-tablet:w-[28px] max-custom-tablet:h-[28px]"
                                onClick={() => updateIndex(1)}
                            >
                                <svg className="w-[23px] pointer-events-none max-custom-tablet:w-[16px]" 
                                    viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#4b4d4b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                </svg>
                            </div>
                        </nav>
                    </motion.div>
                    <motion.div className="relative flex flex-col w-[60%] mt-[32px] 
                        max-dev:h-[200px] max-tablet:h-[90px]
                        max-mob:mt-[16px] max-mob:w-[80%]      
                    "
                        style={{
                            opacity: textOpacity
                        }}
                    >
                        {[...Array(4)].map((_, i) => {
                            return (
                                <AnimatePresence mode="wait">
                                    <motion.p key={i} className="absolute flex flex-col gap-y-[24px] items-start text-[24px] 
                                        max-custom-dev:text-[18px] max-dev:items-center max-dev:text-center
                                        max-custom-tablet:text-[14px]
                                        "
                                        {...anim(opacity, i)}
                                    > 
                                        <span className="flex gap-x-[6px] bg-[#181c1f] rounded-[6px] pt-[4px] px-[16px]">
                                            <span>{i + 1 + "."}</span>
                                            <span>{works[index]}</span>
                                        </span>
                                        
                                        <span key={i} className="flex w-[80%]">
                                            {info[i]}
                                        </span>
                                        
                                    </motion.p>
                                </AnimatePresence>
                            )
                        })}

                        <div className="max-tablet:translate-y-[20px] max-custom-mob:translate-x-[20px]
                            max-dev:absolute max-dev:right-[-100px] max-dev:top-[100px]
                            max-mob:right-[0] max-mob:top-[0px]
                        ">
                            <Magnetic pos="absolute" text="Live code" coord={ { bottom: liveButtonY, right: 0 } }>
                                {(textNode) => {
                                    return (
                                        <Link 
                                            href={`${hrefs[index]}`}
                                            target="_blank"
                                            className="flex justify-center items-center text-center bg-[#151719] w-[180px] h-[180px] rounded-[50%] text-[18px]    cursor-pointer max-dev:w-[120px] max-dev:h-[120px] max-dev:text-[12px] max-tablet:w-[80px] max-tablet:h-[80px] 
                                            max-tablet:text-[10px]
                                                
                                            ">
                                                {textNode}
                                        </Link>
                                    )
                                }}
                            </Magnetic>
                        </div>
                    </motion.div>
                </aside>  
            </div>
            
            <div className="z-[-1] absolute left-[-2000px] flex h-[800px] w-[800px] shadow-[2800px_300px_300px_#290066] rounded-[50%] max-tablet:w-[500px] max-tablet:h-[500px] max-tablet:shadow-[2000px_300px_200px_#290066] 
            max-mob:w-[300px] max-mob:h-[300px]" />
        </main> 
    )
}

function Tab(props: any) {
    const {
        i,
        setIndex,
        work,
        tabs,
        progress
    } = props

    const tabOpacity = useTransform(progress, [0.2, ((i + 1) * 0.2) + 0.2], [0, 1])
    const tabY = useTransform(progress, [0.2, (((i + 1)) * 0.1) + 0.2], [-120, 0])

    const springOp = useSpring(tabOpacity, { stiffness: 140, damping: 12 })
    const springY = useSpring(tabY, { stiffness: 140, damping: 12 })

    useEffect(() => {
        if (i == 0) {
            tabs.current[0].classList.add('active')
        }
    }, [])

    return (
        <Button word={work} hasLine={false}>
            {(textNode: React.ReactNode) => {
                return (
                    <motion.div 
                        className="tab relative flex justify-center items-center w-full mr-[24px] text-nowrap
                            border-[1px] border-white rounded-[6px] uppercase cursor-pointer opacity-0 
                            text-[clamp(14px,2vw,18px)] max-mob:mr-[8px] p-[clamp(5px,0.5vw,12px)] max-mob:min-w-[100px]
                        "  
                        ref={el => { tabs.current[i] = el }}
                        onClick={() => setIndex(i)}
                        style={{
                            opacity: springOp,
                            y: springY,
                        }} 
                    > 
                        {textNode}
                        <Points size={2} padding={4}/>
                        
                        <span
                            className="absolute top-[120%] left-auto pt-[4px] px-[6px] text-[clamp(7px,0.9vw,11px)]
                            rounded-[clamp(3px,0.2vw,8px) bg-[#2c3136] rounded-[2px] text-white" 
                        >
                            zip (github)
                        </span>
                    </motion.div>
                )
            }}
        </Button>
    )
}