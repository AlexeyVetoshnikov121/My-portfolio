export default function Lines(props: any) {
    const {
        pos = "absolute",
        color = "#222222",
        opacity = 1
    } = props

    return (
        <div className="wrapper z-1 pointer-events-none top-0 flex justify-between h-full w-full"
            style={{
                position: pos
            }}
        >
            {[...Array(5)].map((_, i) => {
                return (
                    <span key={i} className="h-full w-[1px]"
                        style={{
                            backgroundColor: color,
                            opacity: opacity
                        }}
                     />
                )
            })}
        </div>
    )
}