import { useContext, useEffect, useRef, useState } from "react"
import Menu from "./Menu"
import { AnimatePresence } from "framer-motion"
import { ScrollContext } from "@/pages/_app"

export default function Burger() {
    const [active, setActive] = useState(false)
    const burger = useRef<HTMLDivElement | null>(null)

    const { scroll, setShadow }: any = useContext(ScrollContext)
    
    useEffect(() => {
        if (active) {
            setShadow(true)
        } else {
            setShadow(false)
        }
    }, [scroll, active])

    useEffect(() => {
        if (!burger.current) return 

        burger.current.classList.toggle("active", active)
    }, [active])

    useEffect(() => {
        const onClose = (e: MouseEvent) => {
            if (!burger.current) return
            const target: any = e.target

            if (!burger.current.contains(target)) {
                setActive(false)
            } 
        }

        window.addEventListener('click', onClose)

        return () => {
            window.removeEventListener('click', onClose)
        }
    }, [])

    return (
        <div ref={burger} className="z-101 burger fixed right-[62px] top-[52px] max-custom-tablet:top-[42px]
            max-custom-tablet:right-[32px]
        ">
            <menu className="z-1 relative flex justify-between h-[30px] w-[30px] px-[2px] cursor-pointer 
                max-custom-tablet:h-[24px] max-custom-tablet:w-[24px]"
                onClick={() => setActive(!active)}
            >
                {[...Array(3)].map((_, i) => {
                    return (
                        <span className="h-full w-[2px] bg-[var(--color-white)]" key={i} 
                        />
                    )
                })}
            </menu>
            <AnimatePresence mode="wait">
                {active && <Menu />}
            </AnimatePresence>
        </div>
    )
}