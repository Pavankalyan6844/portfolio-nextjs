
"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ArrowUpRight,
  Download,
  GitBranch,
} from "lucide-react";
import Link from "next/link";
import { NAV_LINKS } from "@/app/constants/navigations";
import useActiveSection from "@/app/hooks/useActiveSection";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}


export default function MobileMenu({
  isOpen,
  onClose,
}: MobileMenuProps) {
  const activeSection = useActiveSection();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark blurred backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md lg:hidden"
          />

          {/* Navigation drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed right-0 top-0 z-50 flex h-dvh w-[88%] max-w-[420px] flex-col overflow-y-auto border-l border-white/10 bg-[#080e1d]/95 px-6 pt-6 pb-[calc(env(safe-area-inset-bottom)+2rem)] shadow-2xl shadow-blue-950/30 backdrop-blur-2xl lg:hidden sm:p-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-400">
                  Pavan Kalyan S
                </p>
                <h2 className="mt-1 text-lg font-semibold text-white">
                  Explore my portfolio
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-blue-400/40 hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation */}
            <nav className="mt-8 flex-1">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                Navigation
              </p>

              <ul className="space-y-2">
                {NAV_LINKS.map((link, index) => {
                  const sectionId = link.href.replace("#", "");
                  const isActive = activeSection === sectionId;

                  return (
                    <motion.li
                      key={link.label}
                      initial={{ opacity: 0, x: 25 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.12 + index * 0.07,
                        duration: 0.35,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={onClose}
                        aria-current={isActive ? "location" : undefined}
                        className={`group relative flex items-center gap-4 overflow-hidden rounded-xl border px-4 py-4 transition-all duration-300 ${
                          isActive
                            ? "border-blue-400/20 bg-gradient-to-r from-blue-500/15 to-violet-500/10 text-white"
                            : "border-transparent text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span className="font-mono text-xs text-slate-600 transition-colors group-hover:text-blue-400">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="flex-1 text-base font-medium">
                          {link.label}
                        </span>

                        <ArrowUpRight
                          size={17}
                          className={`transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                            isActive
                              ? "text-blue-400"
                              : "text-slate-600 group-hover:text-blue-400"
                          }`}
                        />

                        {isActive && (
                          <span className="absolute bottom-3 left-0 top-3 w-0.5 rounded-full bg-gradient-to-b from-blue-400 to-violet-500" />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom section */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <a
                href="/resume/Pavankalyan.pdf"
                download="Pavankalyan.pdf"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-500 to-violet-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-blue-500/30"
              >
                <Download size={17} />
                Download Resume
                <ArrowUpRight size={16} />
              </a>

              <div className="mt-7 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/Pavankalyan6844"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    onClick={onClose}
                    className="rounded-full border border-white/10 p-2.5 text-slate-400 transition hover:border-blue-400/30 hover:bg-white/5 hover:text-white"
                  >
                
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-github" viewBox="0 0 16 16">
  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
</svg>
                  </a>

                   <a
                    href="https://www.linkedin.com/in/pavankalyans01/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    onClick={onClose}
                    className="rounded-full border border-white/10 p-2.5 text-slate-400 transition hover:border-blue-400/30 hover:bg-white/5 hover:text-white"
                  >
                
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-linkedin" viewBox="0 0 16 16">
  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
</svg>
                  </a>
                </div>

                <p className="text-[10px] font-medium uppercase tracking-widest text-slate-600">
                  Built with passion
                </p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
