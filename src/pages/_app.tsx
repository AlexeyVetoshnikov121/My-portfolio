import Burger from "@/components/index/Burger";
import "@/styles/main.scss";
import LocomotiveScroll from "locomotive-scroll";
import type { AppProps } from "next/app";
import { useEffect, useState, createContext } from "react";
import Head from "next/head";
import Hello from "@/components/transitions/Hello";

type ScrollContextType = {
  scroll?: LocomotiveScroll | null
  setShadow?: (value: boolean) => void
  dir?: boolean
}

export const ScrollContext = createContext<ScrollContextType>({})

export default function App({ Component, pageProps }: AppProps) {
  const [scroll, setScroll] = useState<LocomotiveScroll | null>(null)
  const [shadow, setShadow] = useState(false)
  const [isAnchor, setIsAnchor] = useState(false)
  const [dir, setDir] = useState(false)

  useEffect(() => {
        let locomotiveScroll: LocomotiveScroll | null = null;
        (
          async () => {
            const LocomotiveScroll = (await import('locomotive-scroll')).default
            locomotiveScroll = new LocomotiveScroll()
            setScroll(locomotiveScroll)
          }
        )()

        return () => {
          locomotiveScroll?.destroy();
          setScroll(null);
        }
  }, [])

  useEffect(() => {
        if (!scroll) return
        const lenis: any = scroll.lenisInstance
        let last = 0

        const onScroll = ({ scroll: y }: { scroll: number }) => {
            if (isAnchor) return // якорный переход: меню не трогаем

            if (y > last) setDir(true)
            else if (y < last) setDir(false)
            last = y
        }

        lenis.on('scroll', onScroll)
        return () => lenis.off('scroll', onScroll)
    }, [scroll, isAnchor])

  useEffect(() => {
      if (!scroll) return
      const lenis: any = scroll.lenisInstance

      const onClick = (e: MouseEvent) => {
        
        const target = (e.target as HTMLElement).closest('a[href*="#"]') as HTMLAnchorElement | null
        if (!target) return
        const hash = target.hash
        setIsAnchor(true)

        if (hash === "#home") {
          lenis.scrollTo(0, {
              duration: 2,
              onComplete: () => {
                  setIsAnchor(false) //тк ленис перекрывает scrollTo, придется сбрасывать в false флаг по другому
                  //(см. ниже)
              },
          })
        } else {
          lenis.scrollTo(hash, {
              duration: 2,
              onComplete: () => {
                  setIsAnchor(false) //тк ленис перекрывает scrollTo, придется сбрасывать в false флаг по другому
                  //(см. ниже)
              },
          })
        }
      } 
        
        document.addEventListener('click', onClick)
        
        const cancelAnchor = () => setIsAnchor(false)

        window.addEventListener('wheel', cancelAnchor, { passive: true })
        window.addEventListener('touchmove', cancelAnchor, { passive: true })
        window.addEventListener('keydown', cancelAnchor)

        return () => {
            window.removeEventListener('wheel', cancelAnchor)
            window.removeEventListener('touchmove', cancelAnchor)
            window.removeEventListener('keydown', cancelAnchor)
        }
    }, [scroll])

    useEffect(() => {
      if (!scroll) return

      document.body.classList.remove('is-loading')
      scroll.stop()

      setTimeout(() => {
        scroll.start()
      }, 2600)
    }, [scroll])

  return (
      <ScrollContext value={{
          scroll,
          setShadow,
          dir,
        }
      }>
        
        <Burger />

        <div style={{ pointerEvents: shadow ? "none" : "all"}}>
          <Head>
            <meta name="viewport" content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0"/>
          </Head>
          <Component {...pageProps} />
        </div>

        <Hello />

        {/* темный экран */}
        <div className="z-100 pointer-events-none fixed top-0 h-screen w-screen bg-black"
          style={{
            opacity: shadow ? 0.3 : 0,
            transitionDuration: "0.3s"
          }}
        ></div>
      </ScrollContext>

  ) 
}
