"use client";

import Image from "next/image";
import { assetUrl } from "@/utils/assetUrl";
import { Mail } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";
import DemoTip, { demoMessages, demoTipHost } from "@/components/ui/DemoTip";

const sponsors = [
  {
    name: "FAI",
    logo: assetUrl("/images/logos/fai.webp"),
  },
  {
    name: "Leinster FA",
    logo: assetUrl("/images/logos/lfa.webp"),
  },
  {
    name: "O’Neills",
    logo: assetUrl("/images/logos/oneills_logo.webp"),
  },
  {
    name: "Superior",
    logo: assetUrl("/images/logos/superior.webp"),
  },
  {
    name: "Conrad",
    logo: assetUrl("/images/logos/conrad.webp"),
  },
  {
    name: "UHY",
    logo: assetUrl("/images/logos/UHY_Logo.webp"),
  },
  {
    name: "PM Blinds",
    logo: assetUrl("/images/logos/pm-blinds.webp"),
  }
];

export default function Sponsors() {
  return (
    <section className="sponsers bg-gradient-to-br from-[var(--md-surface-container-low)] to-[var(--md-surface-container)] py-8 sm:py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-2">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-12">
          <h2 className="text-3xl font-bold text-[var(--md-on-surface)] mb-3">Our Partners</h2>
          <p className="text-[var(--md-on-surface-variant)] max-w-2xl mx-auto">
            We&apos;re proud to work with these amazing organizations that support our league and community
          </p>
        </div>
        {/* Sponsors Grid */}
        <div className="max-w-4xl mx-auto">
          {/* Mobile: Single Grid */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 items-center sm:hidden">
            {sponsors.map((sponsor, index) => {
              const isLastItem = index === sponsors.length - 1;
              const shouldCenterMobile = isLastItem && sponsors.length % 3 === 1;
              
              return (
              <div
                key={sponsor.name}
                className={`group flex justify-center items-center ${demoTipHost} hover:opacity-80 transition-opacity duration-300 ${
                  shouldCenterMobile ? 'col-start-2' : ''
                }`}
                style={{ 
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="w-full h-12 flex items-center justify-center px-2 relative">
                  <Image
                    src={sponsor.logo}
                    alt={`${sponsor.name} logo`}
                    fill
                    className="object-contain filter grayscale-0 group-hover:grayscale transition-all duration-300"
                    onError={(e) => {
                      e.currentTarget.style.border = `2px solid var(--md-error)`;
                      e.currentTarget.style.backgroundColor = 'var(--md-error-container)';
                    }}
                  />
                </div>
                <DemoTip>{demoMessages.sponsor}</DemoTip>
              </div>
              );
            })}
          </div>

          {/* Desktop: Split into two rows */}
          <div className="hidden sm:block">
            {/* First Row: First 4 items */}
            <div className="grid grid-cols-4 gap-4 sm:gap-6 md:gap-8 items-center mb-4 sm:mb-6 md:mb-8">
              {sponsors.slice(0, 4).map((sponsor, index) => (
                <div
                  key={sponsor.name}
                  className={`group flex justify-center items-center hover:opacity-80 transition-opacity duration-300 ${demoTipHost}`}
                  style={{ 
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  <div className="w-full h-20 md:h-24 flex items-center justify-center px-2 relative">
                    <Image
                      src={sponsor.logo}
                      alt={`${sponsor.name} logo`}
                      fill
                      className="object-contain filter grayscale-0 group-hover:grayscale transition-all duration-300"
                      onError={(e) => {
                        e.currentTarget.style.border = `2px solid var(--md-error)`;
                        e.currentTarget.style.backgroundColor = 'var(--md-error-container)';
                      }}
                    />
                  </div>
                  <DemoTip>{demoMessages.sponsor}</DemoTip>
                </div>
              ))}
            </div>

            {/* Second Row: Last 3 items centered */}
            <div className="flex justify-center gap-4 sm:gap-6 md:gap-8">
              {sponsors.slice(4).map((sponsor, index) => (
                <div
                  key={sponsor.name}
                  className={`group flex justify-center items-center hover:opacity-80 transition-opacity duration-300 ${demoTipHost}`}
                  style={{ 
                    animationDelay: `${(index + 4) * 100}ms`,
                    width: 'calc(25% - 0.75rem)'
                  }}
                >
                  <div className="w-full h-20 md:h-24 flex items-center justify-center px-2 relative">
                    <Image
                      src={sponsor.logo}
                      alt={`${sponsor.name} logo`}
                      fill
                      className="object-contain filter grayscale-0 group-hover:grayscale transition-all duration-300"
                      onError={(e) => {
                        e.currentTarget.style.border = `2px solid var(--md-error)`;
                        e.currentTarget.style.backgroundColor = 'var(--md-error-container)';
                      }}
                    />
                  </div>
                  <DemoTip>{demoMessages.sponsor}</DemoTip>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-6 sm:mt-12">
          <p className="text-[var(--md-on-surface-variant)] mb-4">
            Interested in becoming a partner?
          </p>
          <span className={buttonStyles({ size: "lg", className: demoTipHost })}>
            <Mail className="w-5 h-5" aria-hidden />
            Get in Touch
            <DemoTip>{demoMessages.email}</DemoTip>
          </span>
        </div>
      </div>
    </section>
  );
}