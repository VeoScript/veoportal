import type { JSX } from "react";

import AboutMe from "~/components/about-me";
import Navigations from "~/components/navigations";

const Banner = (): JSX.Element => {
  return (
    <section className="relative isolate z-20 flex min-h-screen w-full flex-col items-center overflow-hidden border-b border-neutral-200 bg-[#f7f8f6] px-5 pb-8 pt-5 dark:border-neutral-800 dark:bg-[#111412] md:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="hero-stripe-grid absolute inset-0" />
        <div className="absolute -right-52 -top-56 h-[130%] w-[34rem] rotate-[18deg] bg-gradient-to-b from-theme-accent/10 via-theme-accent-soft/60 to-transparent blur-3xl" />
        <div className="absolute -right-24 -top-[12%] h-[130%] w-28 rotate-[18deg] bg-theme-accent/10" />
        <div className="absolute right-32 -top-[10%] h-[125%] w-5 rotate-[18deg] bg-theme-accent/25" />
      </div>
      <div className="relative z-10 flex w-full flex-1 flex-col items-center">
        <Navigations />
        <AboutMe />
      </div>
    </section>
  );
};

export default Banner;
