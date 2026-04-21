import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CTAButton } from "@/components/CTAButton";
import { Sparkles, Heart, Briefcase, Users, Wrench, Stars, Brain } from "lucide-react";

export const Route = createFileRoute("/creations")({
  head: () => ({
    meta: [
      { title: "Creations — AI-Powered Products by VYORA.AI" },
      {
        name: "description",
        content:
          "Explore the AI-powered products VYORA.AI is building across health, lifestyle, business, and more.",
      },
      { property: "og:title", content: "Creations — VYORA.AI" },
      {
        property: "og:description",
        content: "AI Horoscope, Mental Health, and more — built with audience, problem, and scale in mind.",
      },
    ],
  }),
  component: Creations,
});

function Creations() {
  return (
    <>
      <PageHero
        eyebrow="Creations"
        title={<>What We Are <span className="gradient-text">Building</span></>}
        subtitle="At VYORA.AI, we are actively working on multiple AI-powered products across different industries. Each product is designed with a clear audience, a defined problem, and a scalable solution."
      />

      {/* Featured products */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="glass rounded-3xl p-8 h-full gradient-border hover:-translate-y-1 hover:shadow-glow transition-all duration-500 group">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-12 w-12 rounded-xl flex items-center justify-center shadow-glow" style={{ background: "var(--gradient-hero)" }}>
                  <Stars className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xs tracking-widest uppercase text-secondary font-medium">In Development</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3">Horoguide</h3>
              <p className="text-muted-foreground">
                A modern AI-based horoscope system designed to provide meaningful and personalized insights using data and intelligent analysis.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass rounded-3xl p-8 h-full gradient-border hover:-translate-y-1 hover:shadow-glow transition-all duration-500 group">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-12 w-12 rounded-xl flex items-center justify-center shadow-glow" style={{ background: "var(--gradient-hero)" }}>
                  <Brain className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-xs tracking-widest uppercase text-secondary font-medium">In Development</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3">Identical AI</h3>
              <p className="text-muted-foreground">
                A modern AI-powered beauty assistant designed to deliver personalized makeup recommendations using real-time analysis of facial features, skin tone, and user preferences.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other dev areas */}
      <section className="py-16 bg-card/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm tracking-widest uppercase text-primary font-medium mb-3">Other Development Areas</p>
            <h2 className="text-4xl font-bold mb-10">We are also building solutions in</h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { icon: Heart, t: "Health & wellness" },
              { icon: Sparkles, t: "Skincare & beauty" },
              { icon: Briefcase, t: "Business tools" },
              { icon: Users, t: "User support systems" },
              { icon: Wrench, t: "Tech utilities" },
            ].map((item, i) => (
              <Reveal key={item.t} delay={i * 80}>
                <div className="glass rounded-2xl p-6 h-full text-center hover:-translate-y-1 hover:shadow-glow transition-all">
                  <div className="mx-auto h-11 w-11 rounded-xl flex items-center justify-center mb-3" style={{ background: "var(--gradient-hero)" }}>
                    <item.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <p className="font-medium text-sm">{item.t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-sm tracking-widest uppercase text-secondary font-medium mb-3">Our Development Philosophy</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">We don't rush launches.</h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-lg font-semibold">
              {["Build", "Test", "Improve", "Scale"].map((step, i) => (
                <span key={step} className="flex items-center gap-3">
                  <span className="rounded-full glass border border-border px-5 py-2 gradient-border">
                    {step}
                  </span>
                  {i < 3 && <span className="text-primary">→</span>}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="mt-14 flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton to="/vision">Explore All Products</CTAButton>
            <CTAButton to="/connect" variant="ghost">Stay Updated</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
