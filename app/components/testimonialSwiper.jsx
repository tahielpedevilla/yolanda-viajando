"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"

import TestimonialCard from "./testimonialCard"

import "swiper/css"
import "swiper/css/pagination"

const testimonials = [
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
]

export default function TestimonialSwiper() {
	return (
		<Swiper
			pagination={true}
			modules={[Pagination]}
			spaceBetween={16}
			slidesPerView="auto"
			className="w-full h-full mt-8 mb-8"
		>
			{testimonials.map((testimonial) => (
				<SwiperSlide key={testimonial.name} className="max-w-[80vw] sm:max-w-[33vw]">
					<TestimonialCard
						name={testimonial.name}
						description={testimonial.description}
						country={testimonial.country}
						avatarImg={testimonial.avatarImg}
					/>
				</SwiperSlide>
			))}
		</Swiper>
	)
}
