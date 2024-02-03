import Image from "next/image"
import Button from "../components/button"
import { recoleta } from "../page"
import YouTubeCard from "../components/youtubeCard"

const latestYTVideos = [
	{
		title: "Medios económicos, todo lo que debes saber todo lo que debes saber",
		href: "#",
		img: "/banner-video-1.png",
	},
	{
		title: "Medios económicos, todo lo que debes saber todo lo que debes saber",
		href: "#",
		img: "/banner-video-2.png",
	},
	{
		title: "Medios económicos, todo lo que debes saber todo lo que debes saber",
		href: "#",
		img: "/banner-video-3.png",
	},
]

export default function SobreMi() {
	return (
		<main>
			<section className="max-w-screen-xl gap-12 px-6 w-full mx-auto py-20">
				<div className="flex items-center justify-between">
					<div className="flex flex-col flex-1">
						<h1 className={`${recoleta.className} lg:text-[56px] text-[#3E376C]`}>
							¡Hola, soy Yolanda!
						</h1>
						<svg
							className="ml-12"
							xmlns="http://www.w3.org/2000/svg"
							width="405"
							height="10"
							viewBox="0 0 405 10"
							fill="none"
						>
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M401.726 3.09556C322.135 -3.34073 241.417 2.43588 161.739 2.43819C109.053 2.42868 56.3383 1.08745 3.69288 1.26026C2.11453 1.26796 0.840583 2.63289 0.848653 4.32083C0.857677 6.00876 2.14576 7.36892 3.72316 7.36122C56.3629 7.18853 109.071 8.52986 161.753 8.53947C241.287 8.53969 321.853 2.7556 401.301 9.18427C402.876 9.30883 404.245 8.05406 404.368 6.37397C404.481 4.69405 403.292 3.23045 401.726 3.09556Z"
								fill="#F4A952"
							/>
						</svg>
						<p className="text-[#454F5F] leading-relaxed mt-10 max-w-lg">
							Hace tres años emigré a España con el objetivo de estudiar, mejorar mi calidad de vida
							y explorar Europa. Al compartir mi proceso de visa muchas personas comenzaron a
							consultarme y esa ha sido la mayor motivación para construir este proyecto: ayudar a
							cumplir el sueño de muchos.
						</p>
						<p className="text-[#454F5F] leading-relaxed mt-4 max-w-lg">
							Desde entonces ofrezco asesorías personalizadas, y me he especializado en este proceso
							brindando apoyo desde la elección de la universidad hasta completar todos los
							trámites. Te acompaño en cada paso, eliminando complicaciones y compartiendo mi
							experiencia para que no cometas ningún error. ¿Estás listo para dar el primer paso
							hacia tu futuro en España?
						</p>
						<Button className="lg:max-w-xs mt-10" variant="primary" size="large">
							Quiero una asesoría
						</Button>
					</div>
					<div className="flex flex-1 justify-end relative">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="135"
							height="106"
							viewBox="0 0 135 106"
							fill="none"
							className="absolute -top-8 left-40"
						>
							<path
								d="M17.6379 72.3704C17.8727 58.9267 27.1075 44.9268 35.6366 34.9697C37.5447 32.7422 57.188 14.4158 60.1987 18.1155C66.9754 26.4431 56.8156 46.7856 53.892 54.72C51.2324 61.9378 48.5607 69.1346 45.4696 76.1853C44.6164 78.1314 41.7831 82.1137 42.9085 84.5278C51.3938 102.728 79.6061 55.2594 82.0251 51.9941C91.6436 39.0104 103.106 28.035 117.833 21.169"
								stroke="#F4A952"
								stroke-width="34"
								stroke-linecap="round"
							/>
						</svg>
						<Image
							src="/hero-sobre-mi.png"
							alt="yolanda viajando"
							width={385}
							height={567}
							className="rounded-[50px]"
						/>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="133"
							height="127"
							viewBox="0 0 133 127"
							fill="none"
							className="absolute -bottom-8 -right-16"
						>
							<path
								d="M24.9138 51.1158C41.1207 40.3112 91.4083 10.8479 76.0331 22.8063C68.9496 28.3157 62.9866 39.9484 57.3705 46.9686C45.4294 61.895 36.4125 78.1031 26.8973 94.5717C24.798 98.205 22.8895 101.822 20.8567 105.481C19.5925 107.756 19.7905 106.727 21.037 105.481C24.9739 101.544 32.4812 99.6695 37.5359 98.178C62.3934 90.843 87.3819 83.6753 112.547 77.4418"
								stroke="#F4A952"
								stroke-width="40"
								stroke-linecap="round"
							/>
						</svg>
					</div>
				</div>
				<div className="mt-20">
					<h2 className={`${recoleta.className} text-center lg:text-[40px] text-[#1E0E62]`}>
						Lo último en YouTube
					</h2>
					<div className="mt-12 grid grid-cols-3 gap-6">
						{latestYTVideos.map((video) => (
							<YouTubeCard
								title={video.title}
								img={video.img}
								href={video.href}
								key={video.title}
							/>
						))}
					</div>
				</div>
			</section>
		</main>
	)
}
