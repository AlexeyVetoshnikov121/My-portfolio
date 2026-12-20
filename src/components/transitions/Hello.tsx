import { anim } from "@/hooks/anim"
import useDimension from "@/hooks/useDimension"
import { motion } from "framer-motion"
import Points from "../base/Points"
import Lines from "../base/Lines"
import { useEffect, useRef } from "react"

export default function Hello() {
    const { width } = useDimension()
    const helloPage = useRef<HTMLDivElement | null>(null)

    const left = {
        enter: {
            x: (width / 2) * -1,
            transition: {
                duration: 0.8,
                delay: 2,
                ease: [0.76, 0, 0.24, 1]
            }
        }
    }
    const right = {
        enter: {
            x: width / 2,
            transition: {
                duration: 0.8,
                delay: 2,
                ease: [0.76, 0, 0.24, 1]
            }
        }
    }

    const eye = {
        enter: {
            clipPath: `inset(0)`,
            transition: {
                delay: 0.8,
                duration: 0.4,
                ease: [0.65, 0, 0.35, 1]
            }
        }
    }
    const endEye = {
        enter: {
            clipPath: `inset(0 0 100% 0)`,
            transition: {
                delay: 0.8,
                duration: 1.8,
                ease: [0.65, 0, 0.35, 1]
            }
        }
    }
    const backEye = {
        enter: {
            clipPath: `inset(0)`,
            transition: {
                delay: 0.2,
                duration: 0.7,
                ease: [0.65, 0, 0.35, 1]
            }
        }
    }

    useEffect(() => {
        setTimeout(() => {
            if (!helloPage.current) return 

            helloPage.current.style.pointerEvents = "none"
        }, 2200)

        setTimeout(() => {
            if (!helloPage.current) return 

            helloPage.current.style.visibility = "hidden"
        }, 3000)
        
    }, [])

    return (
        <div ref={helloPage} className="z-1000 fixed top-0 h-screen w-full">
            <div className=" flex justify-center items-center h-full">

                <motion.div 
                    {...anim(left)}
                    className="absolute left-0 bg-yellow-300 h-screen w-[50%]" 
                >
                    <Points size={4} color="black" padding={6}/>
                </motion.div>
                <motion.div 
                    {...anim(right)}
                    className="absolute right-0 bg-yellow-300 h-screen w-[50%]" 
                >
                    <Points size={4} color="black" padding={6}/>
                </motion.div>

                <motion.svg viewBox="0 0 16 40" version="1.1" xmlns="http://www.w3.org/2000/svg"
                    className="z-2 absolute translate-y-[50px] w-[240px] h-[240px]"
                    {...anim(endEye)}
                >
                    <motion.path fill-rule="evenodd" clip-rule="evenodd" d="M8 16L3.54223 12.3383C1.93278 11.0162 1 
                        9.04287 1 6.96005C1 3.11612 4.15607 0 8 0C11.8439 0 15 3.11612 15 6.96005C15 9.04287 
                        14.0672 11.0162 12.4578 12.3383L8 16Z" fill="black"
                        {...anim(backEye)}
                        style={{
                            clipPath: `inset(0 100%)`
                        }}
                    />

                    <motion.path
                        d="M3 6H5C6.10457 6 7 6.89543 7 8V9L3 7.5V6Z"
                        fill="yellow"
                        {...anim(eye)}
                        style={{
                            clipPath: `inset(0 100%)`
                        }}
                    >
                        
                    </motion.path>
                    <motion.path
                        d="M11 6C9.89543 
                            6 9 6.89543 9 8V9L13 7.5V6H11Z"
                        fill="yellow"
                        {...anim(eye)}
                        style={{
                            clipPath: `inset(0 100% 0 0)`,
                        }}
                    >

                    </motion.path>
                </motion.svg>
             </div>

             <Lines color="#363636" opacity={0.3} />
        </div>

    )
}