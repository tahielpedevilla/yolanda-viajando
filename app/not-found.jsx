import CustomLink from "./components/customLink"

export default function NotFound() {
	return (
		<main className="py-32 flex items-center justify-center flex-col">
			<h2 className="font-recoleta tracking-tight text-[32px] md:text-[56px] text-[#1E0E62]">
				404
			</h2>
			<p className="text-[#454F5F] leading-relaxed mt-2 md:max-w-lg">
				No pudimos encontrar la página que buscas
			</p>
			<CustomLink href="/" className="mt-8">
				Volver al inicio
			</CustomLink>
		</main>
	)
}
