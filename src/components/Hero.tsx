import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

export function Hero(){
  return (
    <section className="flex flex-col text-center items-center max-w-4xl px-6 py-24 mx-auto">
        <motion.h1 className="text-5xl md:text-6xl font-bold text-white leading-tight"
        initial={{opacity: 0, y:30}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.6}}
        >
          Ship better code,{" "}
          <span className="text-emerald-400">
          faster reviews
          </span>
        </motion.h1>
        <motion.p className="mt-6 max-w-2xl text-lg text-zinc-400"
        initial={{opacity:0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.6, delay: 0.2}}
        >
            DevFlow helps engineering teams catch bugs before they ship,
            automate code reviews, and merge with confidence.
        </motion.p>
        <motion.div className="mt-8 flex gap-4"
        initial={{opacity: 0, y:20}}
        animate={{opacity: 1, y:0}}
        transition={{duration: 0.6, delay: 0.4}}
        >
          <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
            Get Started<ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="border-zinc-700 text-white hover:bg-zinc-800"
          >
            Demo
          </Button>
        </motion.div>
    </section>
  )
}