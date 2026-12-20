import Link from "next/link";
import Points from "../base/Points";
import { useContext, useEffect, useRef, useState } from "react";
import { delay, motion } from "framer-motion";
import { anim } from "@/hooks/anim";
import Button from "../base/Button";
import { ScrollContext } from "@/pages/_app";
import LocomotiveScroll from "locomotive-scroll";

const navLinks = [
    "Home",
    "Works",
    "About",
    "Contact"
]

export default function Nav() {
    const nav = useRef<HTMLElement | null>(null)

    const { 
        scroll,
        dir
    }: any = useContext(ScrollContext)
    
    const navTop = {
        enter: {
            y: dir ? -220 : 0,
            transition: {
                duration: 0.6,
                ease: [0.76, 0, 0.24, 1],
                delay: 0.2
            }
        }
    }

    return (
        <motion.nav ref={nav} className="z-100 fixed w-full h-[150px] max-custom-tablet:h-[110px]"
            {...anim(navTop)}
        >
            <Points color="#4e4c4b" size={3} padding={10}/>
            <div className="nav wrapper flex justify-center items-center w-full h-full">

                <div className="flex items-center justify-between gap-x-[12px] w-full">
                    <nav className="flex items-center gap-x-[44px] max-custom-tablet:gap-x-[12px]">
                        <a href="/">
                            <svg className="icon max-tablet:w-[40px] overflow-visible" width="50px" height="60px" viewBox="0 0 1024 1024" fill="#FFFFFF"  version="1.1" xmlns="http://www.w3.org/2000/svg"  stroke="#FFFFFF">
                            <path d="
                                M921.268 666.934c-33.774-36.31-79.53-58.41-128.838-62.232l-1.274-0.098-557.142-0.546c-108.564 0-196.888
                                88.324-196.888 196.89 0 108.564 88.324 196.888 196.888 196.888h0.034l555.834-0.546
                                2.546-0.1c49.308-3.82 95.064-25.918 128.84-62.228 33.97-36.518 52.678-84.112
                                52.678-134.014s-18.708-97.494-52.678-134.014zM511.22 930.75l-277.23 0.272c-71.708-0.014-130.048-58.36-130.048-130.072
                                0-71.722 58.35-130.074 130.038-130.074l277.24 0.272v259.602z"
                            />
                            <path
                                d="M124.212 541.158c33.542 24.49 74.794 37.978 116.154 37.982h0.008c14.17 0 28.404-1.554 
                                42.304-4.62l1.246-0.274 533.334-161.118c103.896-31.496 162.798-141.646 131.3-245.544-12.502-41.242-37.462-76.444-72.186-101.806-33.552-24.508-74.812-38.004-116.176-38.004a197.046 197.046
                                0 0 0-57.21 8.52L171.216 198.078l-2.41 0.834c-46.08 17.962-83.456 52.386-105.244 96.932-21.914 44.802-26.008
                                95.778-11.532 143.534 12.504 41.236 37.464 76.43 72.182 101.78zM722.404 100.228a130.194 130.194 0 0 1
                                37.792-5.638c56.768 0 107.93 37.988 124.42 92.378 20.806 68.638-18.106 141.408-86.712 162.206l-265.39
                                80.172-75.316-248.432 265.206-80.686z"
                            />
                            </svg>
                        </a>
                        
                        <div className="flex items-center gap-x-[42px] max-mob:hidden max-custom-tablet:gap-x-[8px]">
                            {navLinks.map((link, i) => {
                                return (
                                    <Button key={i} word={link} >
                                        {(textNode: React.ReactNode) => {
                                            return (
                                                <a
                                                    className="flex [&:not(:last-child)]:mx-[16px] [:last-child]:ml-[16px] 
                                                    hover:text-yellow-400 uppercase transition duration-[0.3s] text-[18px]
                                                    max-custom-tablet:text-[14px]" 
                                                    href={`#${link.toLowerCase()}`}
                                                >
                                                    {textNode}
                                                </a>   
                                            )
                                        }}
                                    </Button>
                                )
                            })}
                        </div>
                    </nav>
                    
                </div>
            </div>
        </motion.nav>
    )
}