import Image from "next/image"
import { getConsultancesBasicInfo, getLatestArticles } from "./services/contentful"
import Button from "./components/button"
import BlogCard from "./components/blogCard"
import YouTubeCard from "./components/youtubeCard"
import TestimonialCard from "./components/testimonialCard"
import AsesoriaCard from "./components/asesoriaCard"
import TestimonialSwiper from "./components/testimonialSwiper"
import CustomLink from "./components/customLink"

const consultances = await getConsultancesBasicInfo()
const latestArticles = await getLatestArticles(6)

const testimonials = [
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "🇨🇴 Colombia",
	},
]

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

export default function Home() {
	return (
		<main>
			<section className="max-w-screen-xl gap-12 px-6 flex flex-col md:flex-row items-center justify-between w-full mx-auto py-6 md:py-20">
				<div className="flex flex-col flex-1">
					<h1 className="font-recoleta tracking-tight text-[32px] md:text-[56px] text-[#1E0E62]">
						Te ayudo <br /> a emigrar a España
					</h1>
					<svg
						className="md:hidden"
						width="273"
						height="20"
						viewBox="0 0 273 20"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							fillRule="evenodd"
							clipRule="evenodd"
							d="M270.188 9.11492C216.58 2.21692 162.283 7.52402 108.654 7.06347C73.1918 6.74789 37.7031 5.10057 2.26959 4.96753C1.20728 4.96606 0.357745 6.32345 0.372983 8.01127C0.388862 9.69907 1.26375 11.0666 2.32541 11.068C37.7551 11.2012 73.24 12.8485 108.699 13.1642C162.231 13.6265 216.425 8.31099 269.937 15.2005C270.998 15.3342 271.912 14.0875 271.985 12.4083C272.052 10.7292 271.243 9.25889 270.188 9.11492Z"
							fill="#F4A952"
						/>
					</svg>
					<svg
						className="lg:ml-10 w-[270px] md:w-fit hidden md:block"
						xmlns="http://www.w3.org/2000/svg"
						width="405"
						height="10"
						viewBox="0 0 405 10"
						fill="none"
					>
						<path
							fillRule="evenodd"
							clipRule="evenodd"
							d="M401.726 3.09556C322.135 -3.34073 241.417 2.43588 161.739 2.43819C109.053 2.42868 56.3383 1.08745 3.69288 1.26026C2.11453 1.26796 0.840583 2.63289 0.848653 4.32083C0.857677 6.00876 2.14576 7.36892 3.72316 7.36122C56.3629 7.18853 109.071 8.52986 161.753 8.53947C241.287 8.53969 321.853 2.7556 401.301 9.18427C402.876 9.30883 404.245 8.05406 404.368 6.37397C404.481 4.69405 403.292 3.23045 401.726 3.09556Z"
							fill="#F4A952"
						/>
					</svg>
					<p className="text-[#454F5F] leading-relaxed mt-7 md:mt-10 md:max-w-lg">
						¡Hola! Soy Yolanda, asesora migratoria y apasionada viajera. Estoy aquí para ayudarte a
						lograr tu sueño de estudiar y vivir en España. Comienza a escribir un nuevo capítulo de
						tu vida en Europa ¡Agenda tu asesoría hoy!
					</p>
					<CustomLink
						href="/asesorias"
						className="md:max-w-xs mt-7 md:mt-10"
						variant="primary"
						size="large"
					>
						Quiero una asesoría
					</CustomLink>
				</div>
				<div className="flex flex-1">
					<Image src="/hero-home.webp" alt="yolanda viajando" width={510} height={411} />
				</div>
			</section>
			<section className="max-w-screen-xl text-center px-6 flex flex-col w-full mx-auto py-6 md:py-20 items-center">
				<h2 className="font-recoleta text-2xl lg:text-[40px] text-[#1E0E62]">
					Emigra tranquilo, yo te asesoro
				</h2>
				<p className="text-[#454F5F] max-w-prose mt-8">
					Ya sea que estés comenzando o que hayas avanzado con los trámites de tu visa o estancia de
					estudios, estoy para brindarte asesoría sobre{" "}
					<strong>viajar, estudiar y vivir en España.</strong>
				</p>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6 md:mt-16">
					{consultances.map(({ fields: consultance }) => (
						<AsesoriaCard
							key={consultance.title}
							name={consultance.title}
							description={consultance.description}
							iconAlias={consultance.iconAlias}
							id={consultance.id}
						/>
					))}
				</div>
			</section>
			<section className="bg-[#1E0E62]">
				<div className="max-w-screen-xl overflow-hidden px-6 flex flex-col w-full mx-auto py-6 md:py-20 items-center">
					<h2 className="font-recoleta text-2xl leading-normal text-center lg:text-[40px] text-[#ffffff]">
						¿Qué dicen de mis asesorías?
					</h2>
					<svg
						className="sm:hidden"
						width="158"
						height="13"
						viewBox="0 0 158 13"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							fillRule="evenodd"
							clipRule="evenodd"
							d="M156.36 5.72028C125.301 1.17736 93.8406 4.45064 62.7683 4.03108C42.2216 3.74657 21.66 2.60898 1.12998 2.44146C0.514484 2.43806 0.0218848 3.30554 0.0302417 4.38668C0.03897 5.46781 0.545493 6.34578 1.16062 6.34919C21.6884 6.51674 42.2477 7.65437 62.7922 7.93891C93.8088 8.35934 125.21 5.08046 156.213 9.61775C156.827 9.70584 157.357 8.90943 157.4 7.834C157.439 6.75864 156.971 5.81495 156.36 5.72028Z"
							fill="#F4A952"
						/>
					</svg>
					<svg
						className="hidden sm:block sm:w-[280px] lg:w-fit"
						xmlns="http://www.w3.org/2000/svg"
						width="412"
						height="7"
						viewBox="0 0 412 7"
						fill="none"
					>
						<path
							fillRule="evenodd"
							clipRule="evenodd"
							d="M409.149 1.74648C328.004 -2.0133 245.61 2.05637 164.325 2.42193C110.575 2.65659 56.8084 2.03819 3.09942 2.38946C1.48916 2.40161 0.178441 3.28188 0.172982 4.36324C0.168495 5.44458 1.47153 6.31009 3.08082 6.29796C56.784 5.94678 110.545 6.56527 164.289 6.3307C245.428 5.96742 327.666 1.89366 408.665 5.64921C410.271 5.7218 411.678 4.91167 411.817 3.83475C411.946 2.75797 410.745 1.82574 409.149 1.74648Z"
							fill="#F4A952"
						/>
					</svg>
					<div className="mt-12 hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
						{testimonials.map((testimonial) => (
							<TestimonialCard
								key={testimonial.name}
								name={testimonial.name}
								description={testimonial.description}
								country={testimonial.country}
								avatarImg={testimonial.avatarImg}
							/>
						))}
					</div>
					<Button variant="link" size="default" className="mt-14 hidden md:block">
						Ver más
					</Button>
					<TestimonialSwiper />
				</div>
			</section>
			<section className="max-w-screen-xl px-6 flex flex-col justify-center w-full mx-auto py-6 md:py-20">
				<h2 className="font-recoleta text-2xl text-center lg:text-[40px] text-[#1E0E62]">
					Lo último en YouTube
				</h2>
				<div className="mt-6 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
					{latestYTVideos.map((video) => (
						<YouTubeCard title={video.title} img={video.img} href={video.href} key={video.title} />
					))}
				</div>
			</section>
			<section className="max-w-screen-xl px-6 flex flex-col justify-center w-full mx-auto py-6 md:py-20">
				<h2 className="font-recoleta text-center text-2xl lg:text-[40px] text-[#1E0E62]">
					Lee más sobre vivir en España
				</h2>
				<div className="mt-6 md:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4 md:gap-y-12">
					{latestArticles.map(({ fields: article }) => (
						<BlogCard
							title={article.title}
							label={article.tags[0]}
							img={`https:${article.thumbnail.fields.file.url}`}
							href={`/blog/${article.url}`}
							date={article.date}
							key={article.title}
						/>
					))}
				</div>
			</section>
		</main>
	)
}
