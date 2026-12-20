import { anim } from "@/hooks/anim"
import { motion, animate, Timeline, stagger } from "framer-motion"
import React, { RefObject, useCallback, useEffect, useRef, useState } from "react"
import { rotateX } from '@remotion/animation-utils';

type PropsWord = {
    word?: string,
    hasLine?: boolean,
    active?: boolean,
    chars?: RefObject<any>,
    children?: React.ReactNode,
    content?: string | React.ReactNode
}

export default function Word(props: PropsWord) {
    const {
        word = '',
        hasLine = true,
        active = false,

        chars,
        content = ''
    } = props

    return (
        <div
            className="relative flex flex-col items-center overflow-hidden" 
            style={{
                alignItems: active ? "start" : "end",
            }}
        >   
            <div ref={chars}>
                <h1 className="flex mt-[2px]">{word === '' ? content : word}</h1>
                <h1 className="absolute bottom-[-100%] flex">
                    {word === '' ? content : word}
                </h1>
            </div>
            {hasLine &&
                <p className="h-[2px] bg-yellow-400"
                    style={{
                        width: active ? '100%' : 0,
                        transitionDuration: "0.3s"
                    }}
                />
            }
        </div>
    )
}

