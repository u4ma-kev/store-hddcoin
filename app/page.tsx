"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="w-full px-6 py-4 flex items-center justify-between border-b border-white/10">
        <a href="https://hddcoin.org" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <Image
            src="https://hddcoin.org/wp-content/uploads/2021/11/HDDcoin_logo_grey_300_smooth-1.png"
            alt="HDDCoin"
            width={40}
            height={40}
            className="rounded"
          />
          <span className="text-lg font-semibold tracking-wide">HDDCoin Store</span>
        </a>
        <a
          href="https://hddcoin.org"
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          Back to hddcoin.org →
        </a>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <Image
            src="https://hddcoin.org/wp-content/uploads/2021/11/HDDcoin_logo_grey_300_smooth-1.png"
            alt="HDDCoin Logo"
            width={120}
            height={120}
            className="mx-auto mb-8 rounded-lg"
            priority
          />

          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            Store Coming Soon
          </h1>

          <p className="text-lg md:text-xl text-gray-400 mb-4">
            The official HDDCoin merchandise store is under construction.
          </p>

          <p className="text-gray-500 mb-10 max-w-md mx-auto">
            T-shirts, hoodies, hats, stickers, and more — coming for the HDDCoin community.
            Be the first to know when we launch.
          </p>

          {/* Email signup */}
          <div className="w-full max-w-sm mx-auto">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-gray-200 transition-colors whitespace-nowrap"
                >
                  Notify Me
                </button>
              </form>
            ) : (
              <div className="px-6 py-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                ✓ Thanks! We&apos;ll let you know when the store goes live.
              </div>
            )}
          </div>

          {/* Features teaser */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {[
              { icon: "👕", title: "Apparel", desc: "T-shirts, hoodies, and more" },
              { icon: "🧢", title: "Accessories", desc: "Hats, stickers, and gear" },
              { icon: "🌐", title: "Global Shipping", desc: "Worldwide delivery" },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="text-2xl mb-2">{item.icon}</div>
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-6 py-6 border-t border-white/10 text-center text-sm text-gray-500">
        <p>
          © {new Date().getFullYear()} HDDCoin. All rights reserved.{" "}
          <a href="https://hddcoin.org" className="underline hover:text-white transition-colors">
            hddcoin.org
          </a>
        </p>
      </footer>
    </div>
  );
}
