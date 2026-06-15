import { Button } from "./ui/button";

export function CTA(){
  return(
        <section className="px-6 py-20 max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white">
  Ready to ship{" "}
  <span className="text-emerald-500">better code?</span>
</h1>
         <p className="mt-4 text-zinc-400">Join thousands of teams already using DevFlow.</p>
<Button className="bg-emerald-500 hover:bg-emerald-600 mt-6">
  Get Started Free
</Button>
        </section>
  )
}