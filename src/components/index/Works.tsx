import { useScroll, useTransform, motion, useSpring } from "framer-motion"
import { useEffect, useRef } from "react"
import Tabs from "./Tabs/Tabs"
import Lines from "../base/Lines"
import useDimension from "@/hooks/useDimension"

export default function Works(props: any) {
    const {
        progress
    } = props

    const container = useRef<HTMLDivElement | null>(null)

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'start start']
    })

    const rotate = useTransform(progress, [0, 1], [0, -15])
    const scale = useTransform(progress, [0, 1], [1, 0.8])
    const top = useTransform(progress, [0, 1], [0, 500])

    return (
        <div className="relative">
            <div className="z-3 w-full h-screen bg-black"></div>
            <div id="works" className="absolute w-full h-screen bg-black" />
            <motion.div 
                ref={container} 
                className="z-3 relative flex w-full h-screen bg-black max-tablet:h-screen"
                style={{
                    y: top,
                    rotate: rotate,
                    scale: scale,
                }}
            >
                <Tabs progress={scrollYProgress}/>
                <Lines />
            </motion.div>
        </div>
    )
}