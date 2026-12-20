import { PageConfig } from "next"
import { useEffect, useRef } from "react"

type Props = {
    color?: string,
    size?: number,
    padding?: number
}

export default function Points(props: Props) {
    const {
        color = "white",
        size = 0,
        padding = 0
    } = props

    const container = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        if (!container.current) return 

        container.current.querySelectorAll<HTMLSpanElement>('span').forEach((point, i: number) => {
            point.style.width = `clamp(${size / 2}px, ${2 / size}vw, ${size}px)`
            point.style.height = `clamp(${size / 2}px, ${2 / size}vw, ${size}px)`
            point.style.backgroundColor = color
        })
    })

    return (
        <aside ref={container} className="z-1 absolute top-0 left-0 pointer-events-none flex flex-col w-full h-full" 
            style={{
                padding: `clamp(${padding / 2}px, 5%, ${padding}px)`
            }}
        >
            <div className="point flex w-full justify-between">
                <span className="flex rounded-[50%]" />
                <span className="flex rounded-[50%]" />
            </div>
            <div className="point flex w-full mt-auto justify-between">
                <span className="flex rounded-[50%]" />
                <span className="flex rounded-[50%]" />
            </div>
        </aside>
    )
}