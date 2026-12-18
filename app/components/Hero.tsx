"use client";

import { motion } from "framer-motion";
import { Phone, MessageSquare, GraduationCap, ArrowRight, Award, Trophy, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const proof = [
  { icon: Trophy, label: "2x MLB Draft Pick", sub: "Oakland A's & Texas Rangers" },
  { icon: Award, label: "5 Pro Seasons", sub: "Texas Rangers organization" },
  { icon: ShieldCheck, label: "Head Coach", sub: "Seminole High School, Sanford FL" },
];

export default function Hero() {
  return (
    <section className="hero-v3 relative isolate overflow-hidden bg-ink pt-16 md:pt-20">
      {/* Full-bleed photo */}
      <Image
        src="/9.webp"
        alt="Indoor batting cage training at GFM Training Academy in Seminole County FL"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center -z-20"
      />
      {/* Readability overlay: dark on the text side, photo shows through on the right */}
      <div className="absolute inset-0 -z-10 hero-v3-overlay" />

      <div className="container relative">
        <div className="min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-11rem)] flex flex-col justify-center py-14 md:py-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="eyebrow mb-5"
          >
            <span className="eyebrow-bar" /> Baseball &amp; Softball Training · Seminole County, FL
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-[length:var(--text-hero)] leading-[0.88] text-cream max-w-4xl"
          >
            Train with a
            <br />
            <span className="text-rust">former pro.</span>
            <br />
            Play like one.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-6 text-lg md:text-xl text-chalk max-w-xl leading-relaxed"
          >
            One-on-one and small-group hitting, fielding and speed work with Coach Larry Grayson.
            Daytime sessions for homeschool and Florida Virtual athletes, evenings for everyone else.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <a href="tel:+16892093956" className="btn btn-primary btn-lg">
              <Phone size={20} />
              Call (689) 209-3956
            </a>
            <a href="sms:+16892093956" className="btn btn-ghost btn-lg">
              <MessageSquare size={20} />
              Text Coach Larry
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-5"
          >
            <Link href="/homeschool-athletes" className="inline-flex items-center gap-2 text-brass font-semibold hover:text-cream transition-colors">
              <GraduationCap size={18} />
              Homeschool &amp; FLVS daytime programs
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Proof strip */}
      <div className="relative border-t border-charcoal bg-ink/85 backdrop-blur-sm">
        <div className="container grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-charcoal">
          {proof.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.08 }}
              className="flex items-center gap-4 py-4 sm:py-6 sm:px-6 first:sm:pl-0"
            >
              <p.icon size={28} className="text-brass shrink-0" aria-hidden="true" />
              <div>
                <div className="font-display text-xl md:text-2xl tracking-wide text-cream leading-none">{p.label}</div>
                <div className="text-sm text-slate mt-1">{p.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
