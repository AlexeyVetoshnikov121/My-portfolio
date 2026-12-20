import { useRef, useState } from "react";
import Word from "./Word";
import { animate, Timeline } from "framer-motion";

type Props = {
    word?: string,
    hasLine?: boolean,
    content?: string | React.ReactNode,
    children: (textNode: React.ReactNode) => React.ReactNode,
}

export default function Button(props: Props) {
    const {
        word = '',
        hasLine = true,
        content = '',

        children
    } = props

    const [active, setActive] = useState(false)
    const anim = useRef<Timeline | null>(null)
    const chars = useRef<HTMLDivElement | null>(null)

    const play = (reset: boolean, y: number | string = 0) => {
        anim.current?.stop()

        anim.current = animate(
            chars.current,
            { y: reset ? y : 0 },
            { duration: reset ? 0.3 : 0, }
        )
        
        setActive(reset)
    }

    return (
        <div    
            className="flex"
            onMouseOver={() => play(true, "-100%")}
            onMouseLeave={() => play(false)}
        >
            {children(
                <Word 
                    word={word} 
                    active={active} 
                    hasLine={hasLine} 
                    // рефы ниже
                    chars={chars}
                    content={content}
                />
            )}
            
        </div>
    )
}