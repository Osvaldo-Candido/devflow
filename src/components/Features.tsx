import { GitPullRequest, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: GitPullRequest,
    title: "Automated Reviews",
    description: "AI-powered code review that catches issues before your team does.",
  },
  {
    icon: Shield,
    title: "Security First",
    description: "Scan every pull request for vulnerabilities and secrets automatically.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Get feedback in seconds, not hours. Ship with confidence.",
  },
];

export function Features(){
  return (
    <section id="features" className="px-6 py-20 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8">
        {
          features.map((f, index) => {
            const Icon = f.icon;
            return(
              <motion.div key={f.title} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
              initial={{opacity: 0, y:40}}
              whileInView={{opacity: 1, y:0}}
              transition={{duration: 0.5, delay: index * 0.15}}
              viewport={{once: true}}
              >
                <div className="inline-flex h-10 w-10 items-center justify-center bg-emerald-500/10 rounded-lg">
                  <Icon className="h-5 w-5 text-emerald-400" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">
                  {f.description}
                </p>
              </motion.div>
            )
          })
        }
        </div>
    </section>
  )
}