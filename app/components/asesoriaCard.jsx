import Link from "next/link"
import Button from "../components/button"
import { CalendarIcon, HeadphonesIcon, MsgIcon } from "./icons"
import CustomLink from "./customLink"

const consultancesIcons = {
	calendar: <CalendarIcon />,
	headphones: <HeadphonesIcon />,
	msg: <MsgIcon />,
}

export default function AsesoriaCard({ name, description, iconAlias, id }) {
	return (
		<article className="border bg-white border-[#E5E7EB] rounded-[32px] p-8 flex flex-col items-center gap-8 flex-1 hover:shadow-[24px_36px_64px_rgba(77,77,77,0.15)] transition-shadow duration-300">
			<p className="text-[#1E0E62] tracking-[2px] text-sm font-bold uppercase">{name}</p>
			<div className="flex items-center">{consultancesIcons[iconAlias]}</div>
			<p className="text-[#1E0E62] text-2xl">{description}</p>
			<CustomLink
				withArrow
				size="default"
				variant="tertiary"
				href={`/asesorias/#${id}`}
				className="mt-auto w-full flex items-center flex-row whitespace-nowrap"
			>
				Ver más
			</CustomLink>
		</article>
	)
}
