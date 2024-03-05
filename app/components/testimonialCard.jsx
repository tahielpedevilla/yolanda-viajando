export default function TestimonialCard({ author, testimonial, country }) {
  return (
    <article className="border border-[#E5E7EB4D] rounded-[24px] bg-[#1E0E62] p-6 flex flex-col justify-between gap-6">
      <p className="text-white tracking-[-0.32px]">“{testimonial}”</p>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[#FFFFFF99]">{author}</p>
        <p className="text-[#717171] text-sm">{country}</p>
      </div>
    </article>
  );
}
