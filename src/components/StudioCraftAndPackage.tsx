import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, PackageCheck, Shield, Zap } from 'lucide-react';
import { craftPillars } from '../data/portfolioData';

export const StudioCraftAndPackage: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyCode = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section
      id="craft"
      className="relative py-20 sm:py-28 px-4 sm:px-8 lg:px-24"
    >
      <div className="max-w-[1140px] mx-auto w-full space-y-20">
        {/* Part 1: Engineering Craft Pillars */}
        <div>
          <div className="mb-10 sm:mb-14">
            <p className="font-mono text-xs uppercase tracking-wider text-[#5B1EE6] font-bold mb-2">
              engineering philosophy &amp; technical depth
            </p>
            <h2 className="font-sans font-extrabold text-[clamp(32px,4.8vw,58px)] leading-[1.03] tracking-[-0.035em] m-0">
              <span className="text-[#8E8B84]">How I build. </span>
              <span className="text-[#16161A]">The craft.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5A5852] max-w-[54ch] leading-relaxed">
              True cross-platform excellence is not about lowest common denominators. It is an obsession with 120 FPS frame consistency, local-first data sovereignty, hardware-level security, and zero-bloat primitives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {craftPillars.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="p-6 sm:p-8 rounded-[22px] bg-white border border-black/[0.08] shadow-[0_12px_34px_-16px_rgba(22,22,26,0.10)] hover:shadow-[0_22px_48px_-18px_rgba(22,22,26,0.16)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-black/[0.07] mb-4 font-mono">
                    <span className="text-xl font-bold text-[#5B1EE6]">
                      ({pillar.number})
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-[#7C7972]">
                      {pillar.tagline}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#16161A] tracking-tight mb-2.5">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5A5852] leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/[0.07] flex flex-wrap gap-2">
                  {pillar.details.map((detail) => (
                    <span
                      key={detail}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#F6F4EF] border border-black/[0.07] text-[#2D2C29] flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5B1EE6]" />
                      {detail}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: Open-Source Flutter Package Spotlight */}
        <div
          id="package"
          className="rounded-[26px] sm:rounded-[30px] p-6 sm:p-10 lg:p-12 text-white relative overflow-hidden shadow-[0_28px_70px_-20px_rgba(0,105,255,0.32)]"
          style={{
            background: 'linear-gradient(145deg, #0069FF 0%, #003FA3 100%)',
          }}
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Heading + Terminal Snippets */}
            <div className="lg:col-span-7 space-y-5 min-w-0">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-sky-200 font-bold mb-2">
                  open-source contribution · pub.dev flutter sdk
                </p>
                <h3 className="font-sans font-extrabold text-[clamp(26px,3.6vw,44px)] leading-[1.05] tracking-[-0.03em] text-white break-words">
                  digital_ocean_uploader{' '}
                  <span className="font-mono text-base sm:text-xl font-normal text-sky-200">
                    ^1.0.0
                  </span>
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-white/85 max-w-[54ch] leading-relaxed">
                  A lightweight, pure-Dart package for generating AWS V4 signed URLs and uploading files directly to DigitalOcean Spaces via REST API—shaving 14MB+ off Flutter app bundles.
                </p>
              </div>

              {/* Install snippet */}
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-sky-200">
                  installation
                </span>
                <pre className="font-mono bg-[#0B1120]/85 text-white p-4 rounded-xl text-xs relative w-full border border-white/15 max-w-full overflow-x-auto">
                  <button
                    onClick={() => copyCode('flutter pub add digital_ocean_uploader', 'install')}
                    type="button"
                    className="absolute top-2.5 right-2.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider rounded-md bg-white/15 hover:bg-white hover:text-[#141418] text-white inline-flex items-center gap-1 transition-all"
                  >
                    {copied === 'install' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copied === 'install' ? 'copied' : 'copy'}</span>
                  </button>
                  <code className="block pr-20">
                    <span className="text-sky-400 mr-2">$</span>flutter pub add digital_ocean_uploader
                  </code>
                </pre>
              </div>

              {/* Quick Code Sample */}
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-sky-200">
                  quick implementation
                </span>
                <pre className="font-mono bg-[#0B1120]/85 text-sky-100 p-4 rounded-xl text-[11px] sm:text-xs leading-relaxed relative w-full border border-white/15 max-w-full overflow-x-auto">
                  <button
                    onClick={() =>
                      copyCode(
                        `final uploader = DigitalOceanUploader(\n  accessKey: 'ACCESS_KEY',\n  secretKey: 'SECRET_KEY',\n  bucket: 'spaces-bucket',\n  region: 'nyc3',\n);\nfinal String? url = await uploader.uploadWithUniqueKey(imageFile);`,
                        'code'
                      )
                    }
                    type="button"
                    className="absolute top-2.5 right-2.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider rounded-md bg-white/15 hover:bg-white hover:text-[#141418] text-white inline-flex items-center gap-1 transition-all"
                  >
                    {copied === 'code' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copied === 'code' ? 'copied' : 'copy'}</span>
                  </button>
                  <code className="block pr-16">
                    <span className="text-purple-300">final</span> uploader ={' '}
                    <span className="text-sky-300">DigitalOceanUploader</span>(
                    {'\n'}  accessKey: <span className="text-emerald-300">&apos;ACCESS_KEY&apos;</span>,
                    {'\n'}  secretKey: <span className="text-emerald-300">&apos;SECRET_KEY&apos;</span>,
                    {'\n'}  bucket: <span className="text-emerald-300">&apos;spaces-bucket&apos;</span>,
                    {'\n'}  region: <span className="text-emerald-300">&apos;nyc3&apos;</span>,
                    {'\n'});
                    {'\n'}
                    <span className="text-sky-200/60">// Direct signed upload across 6 platforms</span>
                    {'\n'}
                    <span className="text-purple-300">final</span> url ={' '}
                    <span className="text-purple-300">await</span> uploader.
                    <span className="text-amber-300">uploadWithUniqueKey</span>(imageFile);
                  </code>
                </pre>
              </div>
            </div>

            {/* Right: Metrics + Highlights + CTA */}
            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-3 gap-2.5 p-4 rounded-2xl bg-black/25 border border-white/15 font-mono text-center">
                <div>
                  <div className="text-[10px] uppercase text-sky-200">Peak / Wk</div>
                  <div className="text-xl font-bold text-white mt-0.5">78</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-sky-200">Low / Wk</div>
                  <div className="text-xl font-bold text-white mt-0.5">8</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-sky-200">Platforms</div>
                  <div className="text-xl font-bold text-white mt-0.5">6 / 6</div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-white/90">
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 flex items-start gap-3">
                  <Zap className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                  <span>Pure-Dart HMAC-SHA256 AWS V4 signing with zero native SDK bloat.</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 flex items-start gap-3">
                  <Shield className="w-4 h-4 text-emerald-300 flex-shrink-0 mt-0.5" />
                  <span>Mockable http.Client dependency injection for 100% isolated unit tests.</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 flex items-start gap-3">
                  <PackageCheck className="w-4 h-4 text-sky-200 flex-shrink-0 mt-0.5" />
                  <span>Runs seamlessly across iOS, Android, macOS, Linux, Windows &amp; Web.</span>
                </div>
              </div>

              <a
                href="https://pub.dev/packages/digital_ocean_uploader"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-xl bg-white hover:bg-[#F6F4EF] text-[#141418] font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
              >
                <span>View on pub.dev</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
