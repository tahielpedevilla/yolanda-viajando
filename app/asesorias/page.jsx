
import Link from "next/link"
import Button from "../components/button"
import { getConsultances} from "../services/contenful"


const consultances = await getConsultances()

export default function Asesorias() {
	return (
		<main>
			<section className="max-w-screen-xl text-center px-6 flex flex-col w-full mx-auto py-20 items-center">
				<p className="text-[#454F5F] max-w-prose mt-8">
					Ya sea que estés comenzando o que hayas avanzado con los trámites de tu visa o estancia de
					estudios, estoy para brindarte asesoría sobre{" "}
					<strong>viajar, estudiar y vivir en España.</strong>
				</p>
				<div className="flex items-center gap-8 mt-16">
					{consultances.map(({fields:consultance}) => (
						<AsesoriaCard
							key={consultance.title}
							name={consultance.title}
							description={consultance.description}
							services={consultance.services}
							price_starting_at={consultance.price_starting_at}
							price={consultance.price}
							label={consultance.label}
						/>
					))}
				</div>
			</section>
		</main>
	)
}

function AsesoriaCard({ 
	label,
	price_starting_at,
	price,
	name,
	description,
	services,
}) {
	return (
		<article className="border border-[#E5E7EB] rounded-[32px] p-8 flex flex-col items-center gap-8">
			<p className="text-[#1E0E62] tracking-[2px] text-sm font-bold uppercase">{name}</p>
			<p className="text-[#1E0E62] text-2xl">{description}</p>
			<Link href="#">
				<Button withArrow className="flex items-center flex-row" size="default" variant="outline">
					Solicitar
				</Button>
			</Link>
		</article>
	)
}
