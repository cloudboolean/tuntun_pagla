import { LayoutGrid, List, Users, Video } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { NormalTestimonialCard } from "@/components/cards/NormalTestimonialCard";
import { VideoTestimonialCard } from "@/components/cards/VideoTestimonialCard";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SlidingTabs } from "@/components/motion/SlidingTabs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { VideoTestimonialModal } from "@/components/sections/VideoTestimonialModal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { NORMAL_TESTIMONIAL_AUTHORS, VIDEO_TESTIMONIALS } from "@/data/testimonials";
import { usePageMeta } from "@/hooks/usePageMeta";
import type { VideoTestimonial } from "@/types";

type TestimonialViewMode = "normal" | "video";
type NormalLayoutMode = "grid" | "table";

export function TestimonialsPage() {
  usePageMeta({
    title: "Client Logos & Testimonials — CloudBoolean Technology",
    description:
      "Browse CloudBoolean Technology client partners and company logos across industries.",
  });

  const [searchParams] = useSearchParams();
  const highlightedClient = searchParams.get("client") ?? "";
  const [mode, setMode] = useState<TestimonialViewMode>("normal");
  const [normalLayout, setNormalLayout] = useState<NormalLayoutMode>("grid");
  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);

  useEffect(() => {
    if (!highlightedClient) return;
    setMode("normal");
    setNormalLayout("grid");
    const timer = window.setTimeout(() => {
      document.getElementById(highlightedClient)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [highlightedClient]);

  return (
    <>
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-9 sm:py-12">
        <Container>
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Testimonials" }]} />
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <Eyebrow label="Testimonials" dot />
              <h1 className="font-display mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[50px]">
                Clients who work with CloudBoolean.
              </h1>
              <p className="mt-3 text-sm leading-[1.7] text-[var(--quiet)] sm:text-base">
                Organizations partnering with CloudBoolean across engineering, cloud, and digital
                growth.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-end">
              <SlidingTabs
                variant="segmented"
                layoutId="testimonials-mode-tabs"
                ariaLabel="Testimonial format"
                value={mode}
                onChange={setMode}
                options={[
                  {
                    value: "normal",
                    label: "Client Logos",
                    count: NORMAL_TESTIMONIAL_AUTHORS.length,
                    icon: <Users className="h-3.5 w-3.5" />,
                  },
                  {
                    value: "video",
                    label: "Video Testimonials",
                    count: VIDEO_TESTIMONIALS.length,
                    icon: <Video className="h-3.5 w-3.5" />,
                  },
                ]}
              />

              {mode === "normal" && (
                <SlidingTabs
                  variant="segmented"
                  layoutId="testimonials-layout-tabs"
                  ariaLabel="Normal testimonial layout"
                  value={normalLayout}
                  onChange={setNormalLayout}
                  options={[
                    {
                      value: "grid",
                      label: "Cards",
                      icon: <LayoutGrid className="h-3.5 w-3.5" />,
                    },
                    {
                      value: "table",
                      label: "Roster",
                      icon: <List className="h-3.5 w-3.5" />,
                    },
                  ]}
                />
              )}
            </div>
          </div>
        </Container>
      </section>

      <SectionWrapper bordered={false} className="pt-8 sm:pt-12">
        <Container>
          <AnimatePresence mode="wait">
            {mode === "normal" ? (
              normalLayout === "grid" ? (
                <motion.div
                  key="normal-grid"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <RevealGroup immediate className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {NORMAL_TESTIMONIAL_AUTHORS.map((author) => (
                      <RevealItem key={author.id}>
                        <NormalTestimonialCard
                          author={author}
                          highlighted={highlightedClient === author.id}
                        />
                      </RevealItem>
                    ))}
                  </RevealGroup>
                </motion.div>
              ) : (
                <motion.div
                  key="normal-table"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Mobile stacked roster */}
                  <div className="divide-y divide-[var(--line)] overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] md:hidden">
                    {NORMAL_TESTIMONIAL_AUTHORS.map((author) => (
                      <div key={author.id} className="space-y-3 p-5">
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-11 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--paper)] p-1">
                            <img
                              src={author.logo}
                              alt={`${author.company} logo`}
                              loading="lazy"
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div className="font-display text-lg text-[var(--ink)]">
                            {author.company}
                          </div>
                        </div>
                        <div className="flex flex-wrap justify-between gap-2 text-xs text-[var(--quiet)]">
                          <span className="font-medium text-[var(--ink)]">{author.sector}</span>
                          <span>{author.engagement}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Desktop structured roster table */}
                  <div className="hidden overflow-x-auto rounded-[3px] border border-[var(--line)] bg-[var(--paper-card)] md:block">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--line)] bg-[var(--paper-specs)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--quiet)]">
                          <th className="px-5 py-3.5">Logo</th>
                          <th className="px-5 py-3.5">Organization</th>
                          <th className="px-5 py-3.5">Sector</th>
                          <th className="px-5 py-3.5">Engagement</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--line)]">
                        {NORMAL_TESTIMONIAL_AUTHORS.map((author) => (
                          <tr
                            key={author.id}
                            className="transition-colors hover:bg-[var(--paper)]"
                          >
                            <td className="px-5 py-3.5">
                              <div className="flex h-11 w-20 items-center justify-center overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--paper)] p-1">
                                <img
                                  src={author.logo}
                                  alt={`${author.company} logo`}
                                  loading="lazy"
                                  className="h-full w-full object-contain"
                                />
                              </div>
                            </td>
                            <td className="px-5 py-4 text-sm font-semibold text-[var(--ink)]">
                              {author.company}
                            </td>
                            <td className="px-5 py-4 text-[var(--quiet)]">{author.sector}</td>
                            <td className="px-5 py-4 text-[var(--ink)]">{author.engagement}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )
            ) : (
              <motion.div
                key="video-grid"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <RevealGroup immediate className="grid gap-6 md:grid-cols-2">
                  {VIDEO_TESTIMONIALS.map((item) => (
                    <RevealItem key={item.id}>
                      <VideoTestimonialCard item={item} onPlay={setActiveVideo} />
                    </RevealItem>
                  ))}
                </RevealGroup>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </SectionWrapper>

      <CtaBanner />
      <VideoTestimonialModal item={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
