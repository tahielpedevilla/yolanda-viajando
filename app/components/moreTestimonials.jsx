"use client";

import { useState } from "react";
import Button from "./button";
import TestimonialCard from "./testimonialCard";
import { getMoreTestimonials } from "../services/contentful";

export default function MoreTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showButton, setShowButton] = useState(true);
  const limit = 3;

  const onClickVerMas = () => {
    setLoading(true);

    getMoreTestimonials(limit, page * limit).then(({ items, total }) => {
      setTestimonials((oldValue) => [...oldValue, ...items]);
      if (total < (page + 1) * limit) {
        setPage((actualPage) => actualPage + 1);
      } else setShowButton(false);

      setLoading(false);
    });
  };

  return (
    <div className="hidden md:flex justify-center flex-col w-full">
      <div className="mt-12 grid grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={index}
            author={testimonial.fields.author}
            testimonial={testimonial.fields.testimonial}
            country={testimonial.fields.country}
          />
        ))}
      </div>
      {showButton && (
        <Button
          disabled={loading}
          onClick={onClickVerMas}
          variant="link"
          size="default"
          className="mt-14"
        >
          Ver más
        </Button>
      )}
    </div>
  );
}
