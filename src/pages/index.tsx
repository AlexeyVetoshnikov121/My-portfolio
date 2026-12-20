import Lines from "@/components/base/Lines";
import About from "@/components/index/About";
import Contact from "@/components/index/Contact";
import Nav from "@/components/index/Nav";
import Works from "@/components/index/Works";
import { useScroll } from "framer-motion";

import dynamic from "next/dynamic"
import { useRef } from "react";

const Preview = dynamic(() => import("@/components/index/Preview"), { ssr: false })

export default function Home() {
  const container = useRef(null)

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['0.2 end', 'start start']
  })

  return (
    <div>
      <Nav /> 
      <Preview />
        
      <Works progress={scrollYProgress}/>
      <About progress={scrollYProgress} ref={container}/>
      <Contact />
      
      {/* внизу общий компонент */}
      <Lines pos="fixed"/>
    </div>
  );
}
