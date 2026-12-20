import { useEffect, useState } from "react"

export default function useDimension() {
    const [dimension, setDimension] = useState({ width: 0, height: 0 })
    
    useEffect(() => {
        const onResize = () => {
            setDimension({
                width: window.innerWidth,
                height: window.innerHeight
            })
        }
        onResize()

        window.addEventListener('resize', onResize)

        return () => {
            window.removeEventListener('resize', onResize)
        }
    }, [])

    return dimension
}