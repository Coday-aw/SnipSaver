"use client";
import React from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { useAuth } from "@clerk/nextjs";

const CtaSection = () => {
  const { userId } = useAuth();

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div className="relative rounded-3xl overflow-hidden p-8 sm:p-14 text-center bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-600 text-white shadow-2xl shadow-violet-500/25">
        {/* Ambient background blur circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-cyan-400/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-6 border border-white/20">
            Boost your coding speed
          </span>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-4 text-white">
            Ready to upgrade your snippet workflow?
          </h2>

          <p className="text-white/85 text-base sm:text-lg mb-8 leading-relaxed">
            Never search through closed pull requests or random Slack threads for that one config or script again. Get started in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={userId ? "/dashboard" : "/sign-up"}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-slate-900 bg-white hover:bg-slate-100 shadow-xl shadow-black/10 transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
            >
              {userId ? "Go to Dashboard" : "Create Free Account"}
              <FiArrowRight size={18} />
            </Link>

            {!userId && (
              <Link
                href="/sign-in"
                className="w-full sm:w-auto px-6 py-4 rounded-xl font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200 text-center"
              >
                Sign In to Existing Account
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
