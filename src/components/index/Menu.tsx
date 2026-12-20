import Link from "next/link"
import { motion } from "framer-motion"
import { anim } from "@/hooks/anim"
import Word from "../base/Word"
import { useRef } from "react"
import Points from "../base/Points"
import Button from "../base/Button"

const navLinks = [
    "Home",
    "Works",
    "About",
    "Contact"
]

type ListLength = {
    wordLength: number,
    indexChar: number
}

export default function Menu() {

    const menu = {
        initial: {
            scale: 0,
            translateX: 0,
            translateY: 0,
            transition: {
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1]
            }
        },
        enter: {
            scale: 1,
            translateX: 20,
            translateY: -20,
            transition: {
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1]
            }
        },
        exit: {
            scale: 0,
            translateX: 0,
            translateY: 0,
            transition: {
                duration: 0.8,
                ease: [0.76, 0, 0.24, 1]
            }
        }
    }

    const charAnimate = {
        initial: {
            y: '100%',
            transition: {
                duration: 0.4,
                ease: [0.76, 0, 0.24, 1]
            }
        },
        enter: (listLength: ListLength) => {
            return {
                y: 0,
                transition: {
                    duration: 0.5,
                    delay: 0.05 * listLength.indexChar + 0.2,
                    ease: [0.76, 0, 0.24, 1]
                }
            }
        },
        exit: (listLength: ListLength) => { // i == { wordLength: link.length, primaryLength: navLinks.length }
            return {
                y: '100%',
                transition: {
                    duration: 0.5,
                    delay: 0.05 * (listLength.wordLength - 1 - listLength.indexChar),
                    ease: [0.76, 0, 0.24, 1]
                }
            }
        }
    }

    const parag = {
        initial: {
            opacity: 0,
            transition: {
                duration: 0.8
            }
        },
        enter: {
            opacity: 1,
            transition: {
                duration: 0.8,
                delay: 0.3
            }
        },
        exit: {
            opacity: 0,
            transition: {
                duration: 0.8
            }
        }
    }

    return (
        <motion.nav className="absolute right-0 top-0 w-[300px] h-[400px]
             rounded-[6px] bg-[#222222] text-[var(--color-dark)] origin-top-right
             max-mob:w-[250px] max-mob:h-[300px]
             "
            {...anim(menu)}
        >   
            <Points color="#454343" size={6} padding={8}/>
            <nav className="flex flex-col items-start gap-y-[12px] p-[24px] pt-[62px] 
                max-mob:gap-y-[6px] max-mob:p-[12px] max-mob:pt-[42px]
            ">
                <motion.h1 className="text-[white] mb-[32px] max-mob:text-[14px]"
                    {...anim(parag)}
                >
                    Navigation
                </motion.h1>
                {navLinks.map((link, i) => {
                    return (
                        <Button key={i} content={
                            <div className="flex">
                                {link.split('').map((char, i) => {
                                    const updateLinksLength = { //тут обновление объекта с длиной каждого отдельного слова
                                        wordLength: link.length,
                                        indexChar: i
                                    }
                                    return (
                                        <motion.p 
                                            {...anim(charAnimate, updateLinksLength)}
                                        >
                                            {char}
                                        </motion.p>
                                    )
                                })}
                            </div>
                        }>
                            {(textNode: React.ReactNode) => {
                                return (
                                     <nav 
                                        className="overflow-hidden text-[28px] uppercase text-[white] max-mob:text-[22px]"
                                    >
                                        <a
                                            href={`#${link.toLowerCase()}`}
                                        >
                                            {textNode}
                                        </a>
                                    </nav>
                                )
                            }}
                        </Button>
                    )
                })}
            </nav>
        </motion.nav>
    )
}