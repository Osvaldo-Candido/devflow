import { Button } from "./ui/button";

export function NavBar(){
  return (
    <nav className="flex items-center justify-between px-6 py-y mx-w-7xl mx-auto">
      <div className="text-xl font-bold text-white">
        Dev<span className="text-emerald-400">Flow</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
      <a href="#features" className="hover:text-white transition-colors">Features</a>
      <a href="#testmonials" className="hover:text-white transition-colors">Testmonials</a>
      <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
      </div>
      <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
        Get Started
      </Button>
    </nav>
  )
}