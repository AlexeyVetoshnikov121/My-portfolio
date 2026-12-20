import { Canvas } from "@react-three/fiber";
import Model from "./Canvas/Model";
import { Environment, OrbitControls } from "@react-three/drei";
import { Typewriter } from 'react-simple-typewriter'
import Button from "../base/Button";
import Points from "../base/Points";
import { useEffect, useState } from "react";

const bears = [
    {
        size: 5,
        w: 400,
        h: 400,
        x: '0%',
        y: '10%',
        color: "green"
    },
    {
        size: 5,
        w: 300,
        h: 300,
        x: '70%',
        y: '60%',
        color: "purple"
    },
    {
        size: 8,
        w: 200,
        h: 200,
        x: '80%',
        y: '10%',
        color: "blue"
    },
    {
        size: 8,
        w: 300,
        h: 300,
        x: '10%',
        y: '60%',
        color: "orange"
    }
]

export default function Preview() {
    const [type, setType] = useState(false)
    
    useEffect(() => {
        setTimeout(() => {
            setType(true)
        }, 2200)
    }, [])

    return (
        <div id="home" className="z-2 fixed top-0 flex justify-center items-center w-full h-screen">
            <div className="relative flex justify-center items-center
            ">
                <aside className="flex flex-col w-[800px] pr-[300px]
                    max-custom-dev:w-[700px] max-custom-dev:pr-[200px]
                    max-dev:pr-0 max-dev:text-center max-dev:items-center 
                    max-tablet:w-[500px]
                    max-mob:w-[300px]
                ">
                    <h1 className="text-[62px] h-[300px] max-dev:h-[200px] max-tablet:text-[42px]
                        max-mob:text-[28px] max-mob:h-[100px]
                    ">
                        {type &&
                            <Typewriter 
                                words={['Hello, my name is Alex Vetoshnikov', 'Im beginner <web-developer>..', 'Lets work together friend :)']}
                                loop={1}
                                cursor
                                cursorStyle='.'
                                typeSpeed={30}
                                deleteSpeed={30}
                                delaySpeed={3000}
                            />
                        }
                    </h1>
                    <Button word="Lets work!" hasLine={false}>
                        {(textNode: React.ReactNode) => {
                            return (
                                <a 
                                    href="#contact"
                                    className="relative flex justify-center items-center w-[150px] h-[50px] bg-white max-mob:w-[90px] max-mob:h-[30px] max-mob:text-[13px] 
                                    text-black cursor-pointer">
                                        {textNode}
                                        <Points size={3} padding={3} color="black"/>
                                </a>
                            )
                        }}
                    </Button>
                </aside>
                <div className="absolute right-0 flex w-[500px] h-[500px]
                        max-custom-dev:w-[400px] max-dev:translate-y-[-300px] max-dev:translate-x-[-10px] 
                        max-mob:w-0
                ">
                    <Canvas>
                        <directionalLight position={[3, 5, 2]} intensity={2}/>
                        <Environment preset="city" />

                        <Model size={5} color="red"/>

                    </Canvas>
                </div>
                <div className="shadow z-[-100] absolute top-[-1200] w-[200%] h-[200%]"/>
            </div>
            
            <main className="z-[-1] absolute flex h-screen w-full overflow-hidden">
                    {bears.map((bear, i) => {
                        const { w, h, size, color, x, y } = bear
                        return (
                            <div key={i} className="bear absolute" 
                                style={{ width: w, height: h, right: x, top: y }}
                            >
                                <Canvas>
                                    <directionalLight position={[3, 5, 2]} intensity={2}/>
                                    <Environment preset="city" />
                                    <Model key={i} size={size} color={color}/>
                                    
                                </Canvas>
                            </div>
                        )
                    })}
                
                    
            </main>
            {/* выше 4 медведя отдельно от всего */}
        </div> 
    )
}