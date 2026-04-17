import { createFileRoute } from "@tanstack/react-router";
import { NeuralBackground } from "@/components/NeuralBackground";
import { CTAButton } from "@/components/CTAButton";
import { Reveal } from "@/components/Reveal";
import { Sparkles, Layers, Target, Lightbulb, Compass } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VYORA.AI — Building AI That Actually Helps People Live Better" },
      {
        name: "description",
        content:
          "Next-generation AI company creating intelligent mobile and web applications across health, lifestyle, business, and beyond.",
      },
      { property: "og:title", content: "VYORA.AI — Origin" },
      {
        property: "og:description",
        content:
          "A next-generation AI company creating intelligent mobile and web applications across health, lifestyle, business, and beyond.",
      },
    ],
  }),
  component: Origin,
});

function Origin() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 aurora-bg" />
        <NeuralBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center pt-24">
          <span className="inline-flex items-center gap-2 rounded-full glass border border-border px-4 py-1.5 text-xs font-medium tracking-widest uppercase animate-fade-in">
            <Sparkles className="h-3 w-3 text-primary" />
            Origin · Est. 2023 · Lahore, Pakistan
          </span>

          <h1 className="mt-8 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.98] tracking-tight animate-fade-up">
            Building AI That
            <br />
            <span className="gradient-text">Actually Helps</span>
            <br />
            People Live Better
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-up [animation-delay:150ms]">
            VYORA.AI is a next-generation AI company creating intelligent mobile and web applications
            across health, lifestyle, business, and beyond.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up [animation-delay:300ms]">
            <CTAButton to="/creations">Explore Our Work</CTAButton>
            <CTAButton to="/vision" variant="ghost">See Our Vision</CTAButton>
          </div>

          <div className="mt-16 flex justify-center animate-fade-in [animation-delay:600ms]">
            <div className="h-10 w-6 rounded-full border-2 border-border flex items-start justify-center p-1">
              <div className="h-2 w-1 rounded-full bg-primary animate-float" />
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-medium tracking-widest uppercase text-primary mb-4">Our Story</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-12">The Story of <span className="gradient-text">VYORA.AI</span></h2>
          </Reveal>

          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <Reveal delay={50}>
              <p>
                VYORA.AI was founded in 2023 by{" "}
                <span className="text-foreground font-semibold">Muhammad Shehram Mehmood</span> with a clear intention: to build something from the ground up and take it to a global level.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p>
                What started as a solo journey was driven by ambition, curiosity, and the willingness to take risks without certainty.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <p>
                Everything changed when Shehram met{" "}
                <span className="text-foreground font-semibold">Murtaza Raza</span> and{" "}
                <span className="text-foreground font-semibold">Hussnain Zia Ullah</span> during college. They shared the same mindset, the same hunger to build, and the same long-term vision. What began as individual ambition quickly turned into a strong partnership, and together they formed the core team behind VYORA.AI.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p>
                A defining moment in their journey came during a nationwide competition organized by the Federal Board of Intermediate and Secondary Education in Islamabad. Competing against participants from across Pakistan, the team stayed focused, worked with discipline, and secured{" "}
                <span className="text-foreground font-semibold">1st position nationwide</span>.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <p>That achievement was more than just a win. It proved that their skills, thinking, and teamwork could stand at the highest level.</p>
            </Reveal>
            <Reveal delay={300}>
              <p>But the journey wasn't linear.</p>
            </Reveal>
            <Reveal delay={350}>
              <p>
                Soon after, the team faced a major setback. A betrayal led to a significant financial loss, forcing them into a situation where they had to start again from zero. It was a difficult phase, both professionally and personally.
              </p>
            </Reveal>
            <Reveal delay={400}>
              <p className="text-foreground font-medium text-xl">Instead of stepping back, they chose to rebuild.</p>
            </Reveal>
            <Reveal delay={450}>
              <p>
                With limited resources but stronger clarity, they restarted everything with a deeper understanding of risk, trust, and long-term planning. That phase shaped how VYORA.AI operates today — more focused, more strategic, and more disciplined.
              </p>
            </Reveal>
            <Reveal delay={500}>
              <p>
                Now, VYORA.AI is actively working on multiple AI-based products across different industries, aiming to create solutions that are not only innovative but also practical and scalable for a global audience.
              </p>
            </Reveal>
            <Reveal delay={550}>
              <p>This is still the early stage of the journey.</p>
            </Reveal>
            <Reveal delay={600}>
              <p className="text-foreground font-medium">The vision remains the same: to build, to grow, and to create something that lasts.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="relative py-24 bg-card/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-medium tracking-widest uppercase text-primary mb-4 text-center">What We Do</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">AI-Powered Applications</h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-14">
              We build AI-powered applications designed to solve real-world problems across multiple industries.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Layers, t: "AI-based mobile and web apps" },
              { icon: Target, t: "User-focused digital products" },
              { icon: Compass, t: "Multi-industry solutions" },
              { icon: Lightbulb, t: "Scalable platforms for global users" },
            ].map((item, i) => (
              <Reveal key={item.t} delay={i * 80}>
                <div className="glass rounded-2xl p-6 h-full hover:-translate-y-1 hover:shadow-glow transition-all duration-300 group">
                  <div className="h-11 w-11 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--gradient-hero)" }}>
                    <item.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <p className="font-semibold text-foreground">{item.t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH + WHY */}
      <section className="relative py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <Reveal>
            <div className="glass rounded-3xl p-8 sm:p-10 h-full gradient-border">
              <p className="text-sm font-medium tracking-widest uppercase text-primary mb-3">Our Approach</p>
              <h3 className="text-3xl font-bold mb-5">We don't believe in building random apps.</h3>
              <p className="text-muted-foreground mb-6">Every product we create is:</p>
              <ul className="space-y-3">
                {[
                  "Designed for a specific audience",
                  "Built around real use cases",
                  "Backed by research and iteration",
                  "Focused on long-term impact",
                ].map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shadow-glow shrink-0" />
                    <span className="text-foreground">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass rounded-3xl p-8 sm:p-10 h-full gradient-border">
              <p className="text-sm font-medium tracking-widest uppercase text-secondary mb-3">Why VYORA.AI</p>
              <h3 className="text-3xl font-bold mb-5">We are builders with purpose.</h3>
              <p className="text-muted-foreground mb-6">Because we are not just developers. We combine:</p>
              <ul className="space-y-3">
                {["Technical expertise", "Creative thinking", "Strategic vision"].map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary shrink-0" />
                    <span className="text-foreground">{s}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-muted-foreground">to create products that actually matter.</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row gap-4 justify-center">
          <CTAButton to="/creations">Discover Our Creations</CTAButton>
          <CTAButton to="/minds" variant="ghost">Meet The Minds</CTAButton>
        </div>
      </section>
    </>
  );
}
