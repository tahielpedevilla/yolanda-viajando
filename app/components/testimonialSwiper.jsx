"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import TestimonialCard from "./testimonialCard";

import "swiper/css";
import "swiper/css/pagination";

export default function TestimonialSwiper({ testimonials }) {
  return (
    <Swiper
      pagination={true}
      modules={[Pagination]}
      spaceBetween={16}
      slidesPerView="auto"
      className="w-full h-full mt-8 mb-8"
    >
      {testimonials.map((testimonial) => (
        <SwiperSlide
          key={testimonial.sys.id}
          className="max-w-[80vw] sm:max-w-[33vw]"
        >
          <TestimonialCard
            author={testimonial.fields.author}
            testimonial={testimonial.fields.testimonial}
            country={testimonial.fields.country}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
