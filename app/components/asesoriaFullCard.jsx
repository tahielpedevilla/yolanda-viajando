"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { CheckIcon } from "./icons"
import CustomLink from "./customLink"

const colors = [
	{
		text: "#27B3A3",
		bg: "#EFFFFD",
	},
	{
		text: "#E93A7D",
		bg: "#FFF0F6",
	},
	{
		text: "#F4A952",
		bg: "#FFF8EF",
	},
]

export default function AsesoriaFullCard({ asesoria, i }) {
	const params = useParams()
	const [hash, setHash] = useState()

	useEffect(() => {
		const currentHash = window.location.hash.replace("#", "")
		setHash(currentHash)
	}, [params])

	return (
		<article
			key={asesoria.title}
			id={asesoria.id}
			className={`border scroll-mt-[100px] flex-1 h-fit border-[#E5E7EB] rounded-[32px] p-8 flex flex-col gap-6 md:gap-8 text-left hover:shadow-[24px_36px_64px_rgba(77,77,77,0.15)] transition-shadow duration-300 bg-white ${
				hash === asesoria.id ? "outline-pulse" : ""
			}`}
		>
			<span
				style={{ color: colors[i].text, backgroundColor: colors[i].bg }}
				className="py-2 px-3 rounded-full w-fit text-xs md:text-base"
			>
				{asesoria.label}
			</span>
			<div className="flex items-start">
				<span className="text-sm text-[#1E0E62] mt-0.5">
					{asesoria.price_starting_at ? (
						<>
							Desde <span className="text-lg">$</span>
						</>
					) : (
						<span className="text-lg">$</span>
					)}
				</span>
				<span className="text-[32px] md:text-[58px] font-bold leading-none tracking-tighter text-[#1E0E62]">
					{asesoria.price}
				</span>
				<span className="text-xs font-bold text-[#C8C9D0] self-end mb-1.5">/pago único</span>
			</div>
			<div className="rounded-3xl bg-[#F9F9F9] p-6 flex flex-col items-start">
				<p className="text-[#1E0E62] text-[20px] font-bold">{asesoria.title}</p>
				<p className="text-sm text-[#454F5F]">{asesoria.description}</p>
			</div>
			<ul className="px-6 space-y-4 text-sm md:text-base">
				{asesoria.services.map((s) => (
					<li key={s} className="flex items-center">
						<CheckIcon className="inline mr-3 shrink-0" /> {s}
					</li>
				))}
			</ul>
			<CustomLink
				href={asesoria.url || "#"}
				className="flex items-center flex-row w-full"
				size="large"
				variant="primary"
			>
				Solicitar
			</CustomLink>
		</article>
	)
}
