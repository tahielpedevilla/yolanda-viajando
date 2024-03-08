import { getConsultances } from "../services/contentful"
import PlanCard from "./asesoriaFullCard"

const consultances = await getConsultances()

export default function Asesorias() {
	return (
		<div className="grid grid-cols-1 lg:grid-cols-3 justify-center gap-8 mt-16">
			{consultances.map(({ fields: c }, i) => (
				<PlanCard key={c.id} asesoria={c} i={i} />
			))}
		</div>
	)
}
