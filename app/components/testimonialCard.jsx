import Image from "next/image"

export default function TestimonialCard({ name, description, country, avatarImg }) {
	return (
		<article className="border border-[#E5E7EB4D] rounded-[24px] p-6 flex flex-col gap-6">
			<p className="text-white tracking-[-0.32px]">“{description}”</p>
			<div className="flex gap-3">
				<Image
					src={avatarImg}
					alt={name + description}
					width={44}
					height={44}
					className="rounded-full"
				/>
				<div>
					<p className="text-[#FFFFFF99]">{name}</p>
					<p className="text-[#FFFFFF66] text-sm">{country}</p>
				</div>
			</div>
		</article>
	)
}
