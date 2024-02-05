import Link from "next/link"
import Button from "./button"

export default function ContactForm() {
	return (
		<form className="gap-6 flex flex-col">
			<div className="flex items-center gap-4">
				<label className="flex flex-col text-[#D8D8D8] uppercase text-xs font-medium">
					Nombre
					<input
						type="text"
						placeholder="Ingresa tu nombre"
						className="mt-2 rounded-2xl h-14 placeholder:text-[#95A1B2] text-[#22272F]"
					/>
				</label>
				<label className="flex flex-col text-[#D8D8D8] uppercase text-xs font-medium">
					Apellido
					<input
						type="text"
						placeholder="Ingresa tu apellido"
						className="mt-2 rounded-2xl h-14 placeholder:text-[#95A1B2] text-[#22272F]"
					/>
				</label>
			</div>
			<label className="flex flex-col text-[#D8D8D8] uppercase text-xs font-medium w-full">
				Email
				<input
					type="email"
					placeholder="Ingresa tu email"
					className="mt-2 rounded-2xl h-14 placeholder:text-[#95A1B2] text-[#22272F]"
				/>
			</label>
			<div className="flex items-center gap-4">
				<label className="flex flex-col text-[#D8D8D8] uppercase text-xs font-medium">
					Nacionalidad
					<input
						type="text"
						placeholder="Ingresa tu nombre"
						className="mt-2 rounded-2xl h-14 placeholder:text-[#95A1B2] text-[#22272F]"
					/>
				</label>
				<label className="flex flex-col text-[#D8D8D8] uppercase text-xs font-medium">
					Telefono
					<input
						type="text"
						placeholder="Ingresa tu apellido"
						className="mt-2 rounded-2xl h-14 placeholder:text-[#95A1B2] text-[#22272F]"
					/>
				</label>
			</div>
			<label className="flex flex-col text-[#D8D8D8] uppercase text-xs font-medium">
				Consulta
				<textarea className="text-[#22272F] mt-2 rounded-2xl h-32 resize-none" />
			</label>
			<Link className="underline text-[#95A1B2]" href="#">
				Al enviar mi información, cepto la política de privacidad
			</Link>
			<Button variant="yellow" size="large" className="max-w-[280px]">
				Enviar
			</Button>
		</form>
	)
}
