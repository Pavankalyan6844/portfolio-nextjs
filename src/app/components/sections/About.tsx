"use client";

import Reveal from "../common/Reveal";
import Container from "../ui/Container"
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiPython,
  SiDjango,
  SiMysql,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
} from "react-icons/si";

import { Code2, Server, Database } from "lucide-react";


import { motion } from "framer-motion";

const highlights = [
  { value: "HTML5", icon: SiHtml5, color: "#E34F26", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { value: "CSS3", icon: SiCss, color: "#1572B6", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { value: "JavaScript", icon: SiJavascript, color: "#F7DF1E", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { value: "TypeScript", icon: SiTypescript, color: "#3178C6", url: "https://www.typescriptlang.org/" },
  { value: "React", icon: SiReact, color: "#61DAFB", url: "https://react.dev/" },
  { value: "Next.js", icon: SiNextdotjs, color: "#FFFFFF", url: "https://nextjs.org/" },
  { value: "Python", icon: SiPython, color: "#3776AB", url: "https://www.python.org/" },
  { value: "Django", icon: SiDjango, color: "#44B78B", url: "https://www.djangoproject.com/" },
  { value: "MySQL", icon: SiMysql, color: "#4479A1", url: "https://www.mysql.com/" },
  { value: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", url: "https://tailwindcss.com/" },
  { value: "Bootstrap", icon: SiBootstrap, color: "#7952B3", url: "https://getbootstrap.com/" },
  { value: "Git", icon: SiGit, color: "#F05032", url: "https://git-scm.com/" },
];

export default function About() {
  return (
    <Reveal>

<section
      id="about"
      className="relative w-full overflow-hidden border-t border-white/5 py-16 sm:py-24 md:py-36"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          {/* Section heading
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
              About Me
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Turning ideas into{" "}
              <span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
                digital experiences.
              </span>
            </h2>

{/* CARD Effect  */}
{/* <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
    What I work on
  </p>

  <h3 className="mt-3 text-xl font-semibold text-white">
    Turning concepts into working solutions.
  </h3>

  <div className="mt-6 space-y-5">
    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-blue-500/10 p-3">
        <Code2 className="h-5 w-5 text-blue-400" />
      </div>
      <div>
        <p className="font-medium text-white">Frontend Development</p>
        <p className="text-sm text-slate-500">React · Next.js · JavaScript</p>
      </div>
    </div>

    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-violet-500/10 p-3">
        <Server className="h-5 w-5 text-violet-400" />
      </div>
      <div>
        <p className="font-medium text-white">Backend Development</p>
        <p className="text-sm text-slate-500">Python · Django · REST APIs</p>
      </div>
    </div>

    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-emerald-500/10 p-3">
        <Database className="h-5 w-5 text-emerald-400" />
      </div>
      <div>
        <p className="font-medium text-white">Database Management</p>
        <p className="text-sm text-slate-500">MySQL · SQLite</p>
      </div>
    </div>
  </div>
</div> */}

{/* Approach */}
{/* <div className="mt-10">
  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
    My Approach
  </p>

  <h3 className="mt-4 text-3xl font-bold leading-tight text-white">
    I build. I solve.
    <span className="block bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
      I improve.
    </span>
  </h3>

  <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
    Turning ideas into practical digital experiences through
    thoughtful development and continuous learning.
  </p>

  <div className="mt-9 space-y-7">
    {[
      {
        number: "01",
        title: "Understand",
        description:
          "Understand the problem and plan a practical solution.",
        color: "text-blue-400",
      },
      {
        number: "02",
        title: "Develop",
        description:
          "Build responsive interfaces and reliable backend services.",
        color: "text-violet-400",
      },
      {
        number: "03",
        title: "Improve",
        description:
          "Refine the experience, performance and code quality.",
        color: "text-emerald-400",
      },
    ].map((item) => (
      <div key={item.number} className="flex gap-5">
        <span
          className={`font-mono text-3xl font-bold ${item.color}`}
        >
          {item.number}
        </span>

        <div>
          <h4 className="font-semibold text-white">
            {item.title}
          </h4>
          <p className="mt-1 text-sm leading-6 text-slate-400">
            {item.description}
          </p>
        </div>
      </div>
    ))}
  </div>
</div> */}

          {/* </div>  */}
          
<div>
  <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
    About Me
  </p>

  <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
    Turning ideas into{" "}
    <span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
      digital experiences.
    </span>
  </h2>

  <motion.div
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7 }}
    className="mt-10"
  >
    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
      My Developer Journey
    </p>

    <h3 className="mt-3 text-2xl font-bold text-white">
      Building. Learning. Growing.
    </h3>

    <div className="mt-7 space-y-6">
      {[
        {
          number: "01",
          title: "Understand",
          description: "Understand requirements and plan practical solutions.",
          color: "text-blue-400",
        },
        {
          number: "02",
          title: "Develop",
          description: "Build responsive interfaces and backend services.",
          color: "text-violet-400",
        },
        {
          number: "03",
          title: "Improve",
          description: "Explore new technologies and improve application quality.",
          color: "text-emerald-400",
        },
      ].map((item, index) => (
        <motion.div
          key={item.number}
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: index * 0.15, duration: 0.5 }}
          className="flex gap-5"
        >
          <span className={`font-mono text-2xl font-bold ${item.color}`}>
            {item.number}
          </span>

          <div>
            <h4 className="font-semibold text-white">{item.title}</h4>
            <p className="mt-1 text-sm leading-6 text-slate-400">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, delay: 0.2 }}
    className="mt-10"
  >
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
      Professional Snapshot
    </p>

    <div className="grid grid-cols-2 gap-3">
      {[
        {
          value: "MCA",
          label: "Postgraduate Education",
          color: "text-blue-400",
        },
        {
          value: "Frontend",
          label: "React · Next.js",
          color: "text-violet-400",
        },
        {
          value: "Backend",
          label: "Python · Django",
          color: "text-emerald-400",
        },
        {
          value: "REST",
          label: "API Development",
          color: "text-amber-400",
        },
      ].map((item) => (
        <div
          key={item.value}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/30"
        >
          <h4 className={`text-xl font-bold ${item.color}`}>
            {item.value}
          </h4>
          <p className="mt-1 text-xs text-slate-500">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  </motion.div>
</div>


          {/* Content */}
          <div className=" lg:mt-38   ">
            <p className="text-lg leading-8 text-slate-300">
              I'm Pavan Kalyan, an Associate Technical Consultant focused on
              building modern and responsive web applications.
            </p>

            <p className="mt-6 leading-8 text-slate-400">
              I enjoy working across the frontend and backend, from creating
              responsive interfaces with React and Next.js to building APIs
              and backend services with Django and Django REST Framework.
            </p>

            <p className="mt-6 leading-8 text-slate-400">
              I care about clean UI, reusable components, practical
              architecture, and continuously improving the way applications
              feel and perform.
            </p>

            {/* Highlights */}
      <p className=" mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
      Technologies I Work With . . .
    </p>

<div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
  {highlights.map((item) => {
    const Icon = item.icon;

    return (
      <a
        key={item.value}
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit official ${item.value} website`}
        className="group flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-blue-500/10 sm:p-4"
      >
        <Icon
          size={item.value === "MySQL" ? 38 : 32}
          style={{ color: item.color }}
          className="shrink-0 transition-transform duration-300 group-hover:scale-110"
        />

        <span className="min-w-0 text-sm font-semibold text-slate-200">
          {item.value}
        </span>
      </a>
    );
  })}
</div>


         
          </div>
        </div>
      </Container>
    </section>
    </Reveal>
    
  );
}