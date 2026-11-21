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
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const registerCard = (index: number) => {
    return (element: HTMLElement | null) => {
      cardRefs.current[index] = element;
    };
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: Vertical card animations & services scroll
      mm.add('(min-width: 1024px)', () => {
        // Animate each desktop project card on scroll
        const desktopCards = gsap.utils.toArray<HTMLElement>('.desktop-card-wrapper');
        desktopCards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 60, opacity: 0.7, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 40%',
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // Pinned services scrub for OurFocus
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

      // Mobile & Tablet: Clean scroll with fade & subtle slide-up animation
      mm.add('(max-width: 1023px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.mobile-work-card');
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 35 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            }
          );
        });
      });
    },
    { scope: sectionRef }
  );

  return {
    sectionRef,
    servicesContainerRef,
    servicesTrackRef,
    registerCard,
  };
}
