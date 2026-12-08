"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Keyboard, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { siteConfig } from "@/lib/site-config";
import { StarburstAccent } from "@/components/ui/ServiceIllustration";
import { Reveal } from "@/components/ui/MotionPrimitives";

function GoogleBadge() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Google Review"
    >
      <path
        d="M21.8 12.23c0-.71-.06-1.4-.18-2.06H12v3.9h5.49a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.05-4.4 3.05-7.48Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.75 0 5.06-.91 6.75-2.47l-3.3-2.56c-.91.61-2.08.98-3.45.98-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0 0 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.3 13.75a5.98 5.98 0 0 1 0-3.5V7.61H2.89a10 10 0 0 0 0 8.78l3.41-2.64Z"
        fill="#FBBC05"
      />
      <path
        d="M12 6.05c1.5 0 2.84.51 3.9 1.52l2.92-2.92C17.05 2.99 14.75 2 12 2A10 10 0 0 0 2.89 7.61l3.41 2.64c.8-2.41 3.05-4.2 5.7-4.2Z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function TestimonialsSection() {
  const { testimonialsSection } = siteConfig;

  return (
    <section id="testimonials" className="bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <StarburstAccent className="absolute -left-10 top-12 hidden h-6 w-6 text-accent md:block" />
          <StarburstAccent className="absolute -right-10 top-2 hidden h-6 w-6 text-accent md:block" />

          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {testimonialsSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {testimonialsSection.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <Swiper
            modules={[Pagination, Autoplay, Keyboard, A11y]}
            spaceBetween={24}
            slidesPerView={1}
            keyboard={{ enabled: true }}
            autoplay={{ delay: 5500, disableOnInteraction: true }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 1.25 },
              1024: { slidesPerView: 1.55 },
            }}
            className="reviews-swiper"
          >
            {testimonialsSection.items.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="grid h-full grid-cols-1 overflow-hidden rounded-card border border-line bg-canvas shadow-soft sm:grid-cols-12">
                  {/* Review Text Half */}
                  <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                    <blockquote className="text-sm leading-relaxed text-muted sm:text-base">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>

                    <div className="mt-8 flex items-end justify-between gap-4">
                      <div>
                        <div
                          className="mb-2 flex items-center gap-1 text-accent"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {Array.from({ length: item.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="h-4 w-4 fill-current"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <p className="text-base font-bold text-ink">{item.name}</p>
                        <p className="text-xs text-muted">
                          {item.role}, {item.company}
                        </p>
                      </div>
                      <GoogleBadge />
                    </div>
                  </div>

                  {/* Portrait Photo Half */}
                  <div className="relative min-h-[240px] sm:col-span-5 sm:min-h-[300px]">
                    <Image
                      src={item.photo}
                      alt={item.photoAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
