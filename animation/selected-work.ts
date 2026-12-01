'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useSelectedWorkAnimation() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const servicesContainerRef = useRef<HTMLDivElement | null>(null);
  const servicesTrackRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: Pinned services scrub for OurFocus
      mm.add('(min-width: 1024px)', () => {
        const servicesTrack = servicesTrackRef.current;
        const servicesContainer = servicesContainerRef.current;

        if (servicesTrack && servicesContainer) {
          const getServicesScrollDistance = () =>
            Math.max(0, servicesTrack.scrollHeight - servicesContainer.clientHeight);

          gsap.to(servicesTrack, {
            y: () => -getServicesScrollDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: '#services',
              pin: true,
              scrub: 1,
              start: 'top top',
              end: () => `+=${getServicesScrollDistance()}`,
              invalidateOnRefresh: true,
            },
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return {
    sectionRef,
    servicesContainerRef,
    servicesTrackRef,
  };
}
