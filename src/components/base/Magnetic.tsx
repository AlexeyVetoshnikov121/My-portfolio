import { useMotionValue, motion, animate, useSpring, MotionValue, useTransform, m, Timeline } from "framer-motion"
import { s } from "framer-motion/client"
import { useEffect, useRef } from "react"

type Props = {
    children: (textNode: React.ReactNode) => React.ReactNode,
    pos?: string, 
    text?: string,
    coord?: any
}

export default function Magnetic(props: Props) {
    const {
        pos = "static",
        coord = { top: 0, left: 0, bottom: 0, right: 0},
        text,
        children
    } = props

    const container = useRef<HTMLDivElement | null>(null)
    const animX = useRef<Timeline | null>(null)
    const animY = useRef<Timeline | null>(null)

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseX = useTransform(x, (m: number) => m * 0.3)
    const mouseY = useTransform(y, (m: number) => m * 0.3)

    const textX = useTransform([x, mouseX], ([m, s]: number[]) => m * 0.1)
    const textY = useTransform([y, mouseY], ([m, s]: number[]) => m * 0.1)

    const springX = useSpring(mouseX, { stiffness: 160, damping: 12, mass: 0.2 })
    const springY = useSpring(mouseY, { stiffness: 160, damping: 12, mass: 0.2 })
    
    const springTextX = useSpring(textX, { stiffness: 160, damping: 8, mass: 0.2 })
    const springTextY = useSpring(textY, { stiffness: 160, damping: 8, mass: 0.2 })

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            if (!container.current) return
            const { left, top, width, height } = container.current.getBoundingClientRect()

            const centerX = (e.clientX - left) - width / 2
            const centerY = (e.clientY - top) - height / 2

            x.set(centerX)
            y.set(centerY)
        }

        const stopAll = () => {
            animX.current?.stop()
            animY.current?.stop()
        }

        const onOver = (e: MouseEvent) => {
            stopAll()

            if (!container.current) return
            const { left, top, width, height } = container.current.getBoundingClientRect()

            const centerX = (e.clientX - left) - width / 2
            const centerY = (e.clientY - top) - height / 2

            x.set(centerX)
            y.set(centerY)
        }

        const onLeave = (e: MouseEvent) => {
            animX.current = animate(x, 0, { type: "spring", stiffness: 160, damping: 8, mass: 0.3 })
            animY.current = animate(y, 0, { type: "spring", stiffness: 160, damping: 8, mass: 0.3 })
        }       

        container.current?.addEventListener('mouseover', onOver)
        container.current?.addEventListener('mousemove', onMove)
        container.current?.addEventListener('mouseleave', onLeave)

        return () => {
            container.current?.removeEventListener('mouseover', onOver)
            container.current?.removeEventListener('mousemove', onMove)
            container.current?.removeEventListener('mousemove', onLeave)
        }
    }, [])

    return (
        <motion.div
            ref={container}
            style={{
                position: pos as React.CSSProperties['position'],
                top: coord.top,
                left: coord.left,
                right: coord.right,
                bottom: coord.bottom
            }}
        >
            <motion.div
                style={{
                    x: springX,
                    y: springY
                }}
            >
                {children(
                    <motion.span
                        className="absolute pointer-events-none"
                        style={{
                            x: springTextX,
                            y: springTextY
                        }}
                    >
                        {text}
                    </motion.span>
                )}
               
            </motion.div>
        </motion.div>
    )
}