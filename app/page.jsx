import localFont from "next/font/local"
import Image from "next/image"
import Link from "next/link"
import Button from "./components/button"
import { CalendarIcon, HeadphonesIcon, MsgIcon } from "./components/icons"

const recoleta = localFont({ src: "./recoleta-bold.ttf" })

const asesorias = [
	{
		name: "Asesoría Básica",
		icon: <MsgIcon />,
		description: "Ideal si ya tienes tu proceso iniciado",
	},
	{
		name: "Asesoría Express",
		icon: <HeadphonesIcon />,
		description: "Perfecto para resolver dudas concretas",
	},
	{
		name: "Asesoría Completa",
		icon: <CalendarIcon />,
		description: "Estás decidido a comenzar de cero",
	},
]

const testimonials = [
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "Colombia",
		avatarImg: "/avatar.png",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "Colombia",
		avatarImg: "/avatar.png",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "Colombia",
		avatarImg: "/avatar.png",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "Colombia",
		avatarImg: "/avatar.png",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "Colombia",
		avatarImg: "/avatar.png",
	},
	{
		name: "Iva Ryan",
		description:
			"Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore, illo cupiditate! Debitis, sunt provident!",
		country: "Colombia",
		avatarImg: "/avatar.png",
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

const latestArticles = [
	{
		title: "Comienza tu estancia de estudios en España ya en donde puedas como estar",
		label: "Visa de estudio",
		img: "/blog-example.png",
		href: "#",
		date: "June 28, 2018",
	},
	{
		title: "Comienza tu estancia de estudios en España ya en donde puedas como estar",
		label: "Visa de estudio",
		img: "/blog-example.png",
		href: "#",
		date: "June 28, 2018",
	},
	{
		title: "Comienza tu estancia de estudios en España ya en donde puedas como estar",
		label: "Visa de estudio",
		img: "/blog-example.png",
		href: "#",
		date: "June 28, 2018",
	},
	{
		title: "Comienza tu estancia de estudios en España ya en donde puedas como estar",
		label: "Visa de estudio",
		img: "/blog-example.png",
		href: "#",
		date: "June 28, 2018",
	},
	{
		title: "Comienza tu estancia de estudios en España ya en donde puedas como estar",
		label: "Visa de estudio",
		img: "/blog-example.png",
		href: "#",
		date: "June 28, 2018",
	},
	{
		title: "Comienza tu estancia de estudios en España ya en donde puedas como estar",
		label: "Visa de estudio",
		img: "/blog-example.png",
		href: "#",
		date: "June 28, 2018",
	},
]

export default function Home() {
	return (
		<main>
			<section className="max-w-screen-xl gap-12 px-6 flex items-center justify-between w-full mx-auto py-20">
				<div className="flex flex-col flex-1">
					<h1 className={`${recoleta.className} lg:text-[56px] text-[#1E0E62]`}>
						Te ayudo <br /> a emigrar a España
					</h1>
					<svg
						className="ml-10"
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
						¡Hola! Soy Yolanda, asesora migratoria y apasionada viajera. Estoy aquí para ayudarte a
						lograr tu sueño de estudiar y vivir en España. Comienza a escribir un nuevo capítulo de
						tu vida en Europa ¡Agenda tu asesoría hoy!
					</p>
					<Button className="lg:max-w-xs mt-10" variant="primary" size="large">
						Quiero una asesoría
					</Button>
				</div>
				<div className="flex flex-1">
					<Image src="/hero-home.png" alt="yolanda viajando" width={510} height={411} />
				</div>
			</section>
			<section className="max-w-screen-xl text-center px-6 flex flex-col w-full mx-auto py-20 items-center">
				<h2 className={`${recoleta.className} lg:text-[40px] text-[#1E0E62]`}>
					Emigra tranquilo, yo te asesoro
				</h2>
				<p className="text-[#454F5F] max-w-prose mt-8">
					Ya sea que estés comenzando o que hayas avanzado con los trámites de tu visa o estancia de
					estudios, estoy para brindarte asesoría sobre{" "}
					<strong>viajar, estudiar y vivir en España.</strong>
				</p>
				<div className="flex items-center gap-8 mt-16">
					{asesorias.map((asesoria) => (
						<AsesoriaCard
							key={asesoria.name}
							name={asesoria.name}
							description={asesoria.description}
							icon={asesoria.icon}
						/>
					))}
				</div>
			</section>
			<section className="bg-[#1E0E62]">
				<div className="max-w-screen-xl px-6 flex flex-col w-full mx-auto py-20 items-center">
					<h2 className={`${recoleta.className} text-center lg:text-[40px] text-[#ffffff]`}>
						Emigra tranquilo, yo te asesoro
					</h2>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="412"
						height="7"
						viewBox="0 0 412 7"
						fill="none"
					>
						<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M409.149 1.74648C328.004 -2.0133 245.61 2.05637 164.325 2.42193C110.575 2.65659 56.8084 2.03819 3.09942 2.38946C1.48916 2.40161 0.178441 3.28188 0.172982 4.36324C0.168495 5.44458 1.47153 6.31009 3.08082 6.29796C56.784 5.94678 110.545 6.56527 164.289 6.3307C245.428 5.96742 327.666 1.89366 408.665 5.64921C410.271 5.7218 411.678 4.91167 411.817 3.83475C411.946 2.75797 410.745 1.82574 409.149 1.74648Z"
							fill="#F4A952"
						/>
					</svg>
					<div className="mt-12 grid grid-cols-3 gap-6">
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
					<Button variant="link" size="default" className="mt-14">
						Ver más
					</Button>
				</div>
			</section>
			<section className="max-w-screen-xl px-6 flex flex-col justify-center w-full mx-auto py-20">
				<h2 className={`${recoleta.className} text-center lg:text-[40px] text-[#1E0E62]`}>
					Lo último en YouTube
				</h2>
				<div className="mt-12 grid grid-cols-3 gap-6">
					{latestYTVideos.map((video) => (
						<YouTubeCard title={video.title} img={video.img} href={video.href} key={video.title} />
					))}
				</div>
			</section>
			<section className="max-w-screen-xl px-6 flex flex-col justify-center w-full mx-auto py-20">
				<h2 className={`${recoleta.className} text-center lg:text-[40px] text-[#1E0E62]`}>
					Lee más sobre vivir en España
				</h2>
				<div className="mt-12 grid grid-cols-3 gap-x-6 gap-y-12">
					{latestArticles.map((article) => (
						<BlogCard
							title={article.title}
							label={article.label}
							img={article.img}
							href={article.href}
							date={article.date}
							key={article.title}
						/>
					))}
				</div>
			</section>
		</main>
	)
}

function AsesoriaCard({ name, description, icon }) {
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

function TestimonialCard({ name, description, country, avatarImg }) {
	return (
		<article className="border border-[#E5E7EB4D] rounded-[24px] p-6 flex flex-col gap-6">
			<p className="text-white tracking-[-0.32px]">“{description}”</p>
			<div className="flex gap-3">
				<Image
					src={avatarImg}
					alt={name + description}
					width={44}
					height={44}
					className="rounded-full"
				/>
				<div>
					<p className="text-[#FFFFFF99]">{name}</p>
					<p className="text-[#FFFFFF66] text-sm">{country}</p>
				</div>
			</div>
		</article>
	)
}

function YouTubeCard({ title, img, href }) {
	return (
		<a target="_blank" href={href} className="flex flex-col">
			<Image src={img} alt={title} width={662} height={397} className="rounded-[24px]" />
			<p className="text-[#1E0E62] mt-4 line-clamp-1">{title}</p>
		</a>
	)
}

function BlogCard({ title, label, img, href, date }) {
	return (
		<article className="flex flex-col">
			<div className="relative">
				<Image src={img} alt={title} width={325} height={268} className="rounded-[24px] w-full" />
				<div className="rounded-full py-2 px-4 text-[#482BE7] font-medium bg-[#F5F3FF] text-xs absolute top-6 right-4">{label}</div>
			</div>
			<h3 className="text-[#121416] text-2xl font-medium mt-4 line-clamp-2">{title}</h3>
			<div className="flex items-center justify-between mt-4">
				<Link href={href}>
					<Button variant="link" size="default" className="text-[#482BE7] p-0 hover:text-[#482BE7]">
						Ver más
					</Button>
				</Link>
				<span>{date}</span>
			</div>
		</article>
	)
}
