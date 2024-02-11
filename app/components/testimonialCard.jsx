export default function TestimonialCard({ name, description, country, avatarImg }) {
	return (
		<article className="border border-[#E5E7EB4D] rounded-[24px] bg-[#1E0E62] p-6 flex flex-col gap-6">
			<p className="text-white tracking-[-0.32px]">“{description}”</p>
			<div className="flex items-center justify-between gap-3">
				<p className="text-[#FFFFFF99]">{name}</p>
				<p className="text-[#717171] text-sm">{country}</p>
			</div>
		</article>
	)
}
