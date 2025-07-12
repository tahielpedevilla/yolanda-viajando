import Image from "next/image"
import Planes from "../components/planes"
import CustomLink from "../components/customLink"
import { unstable_noStore as noStore } from 'next/cache';

export default function Asesorias() {
	noStore()
	return (
		<main>
			<section className="bg-[#1E0E62] py-6 md:py-20">
				<div className="max-w-screen-xl flex-col md:flex-row gap-12 px-6 flex items-center justify-between w-full mx-auto">
					<div className="flex flex-col flex-1">
						<h1 className="font-recoleta text-[32px] md:text-[56px] text-white">
							Aquí comienza <br /> tu viaje
						</h1>
						<svg
							className="md:hidden"
							width="122"
							height="18"
							viewBox="0 0 122 18"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								fill-rule="evenodd"
								clipRule="evenodd"
								d="M120.536 8.91891C96.5317 1.49485 72.3409 6.26698 48.3913 5.27904C32.5544 4.61472 16.6926 2.61864 0.87044 2.1371C0.396111 2.12519 0.0301474 3.47399 0.0535516 5.16166C0.077242 6.84932 0.481324 8.22519 0.955367 8.2371C16.7759 8.71867 32.6359 10.7148 48.4711 11.3791C72.3777 12.3678 96.5226 7.58633 120.483 15.001C120.958 15.1451 121.354 13.9076 121.37 12.2294C121.383 10.5513 121.008 9.07323 120.536 8.91891Z"
								fill="#F4A952"
							/>
						</svg>
						<svg
							className="hidden md:block"
							xmlns="http://www.w3.org/2000/svg"
							width="213"
							height="19"
							viewBox="0 0 213 19"
							fill="none"
						>
							<path
								fillRule="evenodd"
								clipRule="evenodd"
								d="M210.888 8.9296C168.972 1.82383 126.566 6.91963 84.6593 6.25078C56.9483 5.79746 29.2115 4.01239 1.52377 3.74171C0.69369 3.73612 0.0351463 5.09011 0.0536096 6.77787C0.0725739 8.46561 0.761508 9.83642 1.59108 9.84202C29.2758 10.1128 57.0096 11.8979 84.7176 12.3513C126.549 13.0214 168.875 7.91687 210.715 15.0138C211.544 15.1516 212.254 13.9086 212.304 12.2298C212.35 10.551 211.712 9.07766 210.888 8.9296Z"
								fill="#F4A952"
							/>
						</svg>
						<p className="text-white leading-relaxed mt-7 md:mt-10 lg:max-w-lg">
							¿Quieres estudiar en España y no sabes por dónde empezar? ¿Te sientes perdido en el
							proceso? Estoy aquí para que tomes decisiones estratégicas, con mi asesoría podrás
							migrar de la manera correcta. ¡Estoy aquí para guiarte en cada paso del camino!
						</p>
						<CustomLink
							href="#asesoria-basica"
							className="lg:max-w-xs mt-7 md:mt-10"
							variant="secondary"
							size="large"
						>
							Ver paquetes
						</CustomLink>
					</div>
					<div className="flex flex-1">
						<Image src="/hero-asesorias.webp" alt="yolanda viajando" width={510} height={411} />
					</div>
				</div>
			</section>
			<section className="max-w-screen-xl text-center px-6 flex flex-col w-full mx-auto py-6 md:py-20 items-center">
				<h2 className="font-recoleta text-2xl lg:text-[40px] text-[#1E0E62]">
					Asesorías personalizadas
				</h2>
				<p className="text-[#454F5F] max-w-prose mt-8">
					Elige la opción que mejor se adapte a tu caso, ya sea que estés comenzando o que hayas
					avanzado en el proceso. Contarás con mi experiencia y conocimientos para que logres
					estudiar, trabajar y vivir en España.
				</p>
				<Planes />
			</section>
			<section className="max-w-screen-xl text-center px-6 flex flex-col w-full mx-auto py-6 md:py-20 items-center">
				<h2 className="font-recoleta text-2xl lg:text-[40px] text-[#1E0E62]">
					Te asesoro en estos temas
				</h2>
				<p className="text-[#454F5F] max-w-prose mt-8">
					Elige la opción que mejor se adapte a tu proceso, ya sea que estés comenzando o que hayas
					avanzado por tu cuenta en el proceso.
				</p>
				<div className="flex flex-col items-center w-full mt-6 lg:mt-16 gap-8">
					<div className="py-4 px-4 lg:px-14 lg:py-12 bg-[url('/bg-how-1.webp')] bg-cover rounded-3xl lg:rounded-[32px] w-full flex flex-col-reverse lg:flex-row lg:items-center justify-between">
						<div className="flex flex-col lg:pl-8">
							<div className="flex items-center gap-4 mt-7 lg:mt-0">
								<svg
									className="w-10 h-10"
									width="44"
									height="44"
									viewBox="0 0 44 44"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M27.5547 9.77887L34.2211 3.33464C35.0757 2.48009 36.2347 2 37.4432 2C38.6518 2 39.8108 2.48009 40.6654 3.33464C41.5199 4.1892 42 5.34823 42 6.55676C42 7.76528 41.5199 8.92431 40.6654 9.77887L34.2211 16.4453L39.7765 33.1114L34.2211 38.7779L26.4436 24.2228L19.7772 30.8893V37.5557L15.3329 42L11.9997 32.0003L2 28.6671L6.44429 24.2228H13.1107L19.7772 17.5564L5.33322 9.77887L10.8886 4.2235L27.5547 9.77887Z"
										stroke="#90FFF2"
										strokeWidth="3"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
								<span className="text-xl lg:text-[28px] text-[#1E0E62]">Viajar a España</span>
							</div>
							<ul className="space-y-2 lg:space-y-4 pb-2 lg:pb-0 text-[#1E0E62] mt-4 text-sm lg:text-base">
								<li className="flex items-center gap-4">
									<svg
										width="14"
										height="10"
										viewBox="0 0 14 10"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M1 5L4.97059 8.5L13 1.5"
											stroke="#90FFF2"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
									Resolución de dudas
								</li>
								<li className="flex items-center gap-4">
									<svg
										width="14"
										height="10"
										viewBox="0 0 14 10"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M1 5L4.97059 8.5L13 1.5"
											stroke="#90FFF2"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
									Preguntas ilimitadas
								</li>
								<li className="flex items-center gap-4">
									<svg
										width="14"
										height="10"
										viewBox="0 0 14 10"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M1 5L4.97059 8.5L13 1.5"
											stroke="#90FFF2"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
									Homologación
								</li>
							</ul>
						</div>
						<Image
							className="w-full lg:w-fit object-cover lg:object-none rounded-2xl lg:rounded-3xl"
							src="/how-1.webp"
							alt="white plane"
							width={439}
							height={238}
						/>
					</div>
					<div className="py-5 px-4 lg:px-14 lg:py-12 bg-[url('/bg-how-2.webp')] bg-cover rounded-3xl lg:rounded-[32px] w-full flex flex-col-reverse lg:flex-row-reverse lg:items-center justify-between">
						<div className="flex flex-col pr-8">
							<div className="flex items-center gap-4 mt-7 lg:mt-0">
								<svg
									width="44"
									height="36"
									viewBox="0 0 44 36"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M22 33.7842C18.9596 32.0288 15.5107 31.1047 12 31.1047C8.48927 31.1047 5.04038 32.0288 2 33.7842V4.89531C5.04038 3.13995 8.48927 2.21582 12 2.21582C15.5107 2.21582 18.9596 3.13995 22 4.89531M22 33.7842C25.0404 32.0288 28.4893 31.1047 32 31.1047C35.5107 31.1047 38.9596 32.0288 42 33.7842V4.89531C38.9596 3.13995 35.5107 2.21582 32 2.21582C28.4893 2.21582 25.0404 3.13995 22 4.89531M22 33.7842V4.89531"
										stroke="#644DC7"
										strokeWidth="4"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
								<span className="text-[28px] text-[#FFFFFF]">Estudiar en España</span>
							</div>
							<ul className="space-y-2 lg:space-y-4 pb-2 lg:pb-0 text-[#DDDDDD] mt-4">
								<li className="flex items-center gap-4">
									<svg
										width="14"
										height="10"
										viewBox="0 0 14 10"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M1 5L4.97059 8.5L13 1.5"
											stroke="#644DC7"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
									Resolución de dudas
								</li>
								<li className="flex items-center gap-4">
									<svg
										width="14"
										height="10"
										viewBox="0 0 14 10"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M1 5L4.97059 8.5L13 1.5"
											stroke="#644DC7"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
									Preguntas ilimitadas
								</li>
								<li className="flex items-center gap-4">
									<svg
										width="14"
										height="10"
										viewBox="0 0 14 10"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M1 5L4.97059 8.5L13 1.5"
											stroke="#644DC7"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
									Homologación
								</li>
							</ul>
						</div>
						<Image
							className="w-full lg:w-fit object-cover lg:object-none rounded-2xl lg:rounded-3xl"
							src="/how-2.webp"
							alt="white plane"
							width={439}
							height={238}
						/>
					</div>
					<div className="py-5 px-4 lg:px-14 lg:py-12 bg-[url('/bg-how-3.webp')] bg-cover rounded-3xl lg:rounded-[32px] w-full flex flex-col-reverse lg:flex-row lg:items-center justify-between">
						<div className="flex flex-col lg:pl-8">
							<div className="flex items-center gap-4 mt-7 lg:mt-0">
								<svg
									width="44"
									height="44"
									viewBox="0 0 44 44"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M15.3333 42V28.6667C15.3333 27.4879 15.8016 26.3575 16.6351 25.524C17.4686 24.6905 18.599 24.2222 19.7778 24.2222H24.2222C25.401 24.2222 26.5314 24.6905 27.3649 25.524C28.1984 26.3575 28.6667 27.4879 28.6667 28.6667V42M6.44444 22H2L22 2L42 22H37.5556V37.5556C37.5556 38.7343 37.0873 39.8648 36.2538 40.6983C35.4203 41.5317 34.2899 42 33.1111 42H10.8889C9.71015 42 8.57969 41.5317 7.74619 40.6983C6.9127 39.8648 6.44444 38.7343 6.44444 37.5556V22Z"
										stroke="#FFE2C1"
										strokeWidth="4"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
								<span className="text-xl lg:text-[28px] text-[#1E0E62]">Vivir en España</span>
							</div>
							<ul className="space-y-2 lg:space-y-4 pb-2 lg:pb-0 text-[#1E0E62] mt-4 text-sm lg:text-base">
								<li className="flex items-center gap-4">
									<svg
										width="14"
										height="10"
										viewBox="0 0 14 10"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M1 5L4.97059 8.5L13 1.5"
											stroke="#FFE2C1"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
									Resolución de dudas
								</li>
								<li className="flex items-center gap-4">
									<svg
										width="14"
										height="10"
										viewBox="0 0 14 10"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M1 5L4.97059 8.5L13 1.5"
											stroke="#FFE2C1"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
									Preguntas ilimitadas
								</li>
								<li className="flex items-center gap-4">
									<svg
										width="14"
										height="10"
										viewBox="0 0 14 10"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M1 5L4.97059 8.5L13 1.5"
											stroke="#FFE2C1"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
									Homologación
								</li>
							</ul>
						</div>
						<Image
							className="w-full lg:w-fit object-cover lg:object-none rounded-2xl lg:rounded-3xl"
							src="/how-3.webp"
							alt="white plane"
							width={439}
							height={238}
						/>
					</div>
				</div>
			</section>
		</main>
	)
}
