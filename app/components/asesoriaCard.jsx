import Link from "next/link"
import Button from "../components/button"

export default function AsesoriaCard({ name, description, icon }) {
	return (
		<article className="border border-[#E5E7EB] rounded-[32px] p-8 flex flex-col items-center gap-8">
			<p className="text-[#1E0E62] tracking-[2px] text-sm font-bold uppercase">{name}</p>
			<div className="flex items-center">{icon}</div>
			<p className="text-[#1E0E62] text-2xl">{description}</p>
			<Link href="#">
				<Button withArrow className="flex items-center flex-row" size="default" variant="outline">
					Ver más
				</Button>
			</Link>
		</article>
	)
}
