import BlogCard from "../components/blogCard"
import { recoleta } from "../page"
import { getLatestArticles } from "../services/contentful"

const articles = await getLatestArticles()

export default function Blog() {
	return (
		<main>
			<section className="max-w-screen-xl gap-12 px-6 w-full mx-auto py-20">
				<div className="flex flex-col items-center">
					<h1 className={`${recoleta.className} text-center lg:text-[56px] text-[#1E0E62]`}>
						Explora mi blog
					</h1>
					<svg
						width="381"
						height="10"
						viewBox="0 0 381 10"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M378.368 3.42093C303.43 -3.09807 227.445 2.59444 152.433 2.51385C102.832 2.44951 53.2028 1.05346 3.64031 1.17148C2.1544 1.17754 0.956471 2.54112 0.965826 4.22904C0.976077 5.91694 2.19015 7.27841 3.67517 7.27236C53.2322 7.15444 102.856 8.55059 152.452 8.61502C227.329 8.69801 303.171 2.99786 377.973 9.50908C379.456 9.63527 380.744 8.38196 380.858 6.70202C380.963 5.02224 379.842 3.55744 378.368 3.42093Z"
							fill="#F4A952"
						/>
					</svg>
				</div>
				<div className="flex items-center gap-2 w-full justify-center mt-12">
					<button className="py-2 px-4 bg-[#1E0E62] rounded-full text-white text-sm">Hover</button>
					<button className="py-2 px-4 bg-[#F5F3FF] rounded-full text-[#482BE7] text-sm">
						Viaje
					</button>
					<button className="py-2 px-4 bg-[#F5F3FF] rounded-full text-[#482BE7] text-sm">
						Viaje
					</button>
					<button className="py-2 px-4 bg-[#F5F3FF] rounded-full text-[#482BE7] text-sm">
						Europa
					</button>
				</div>
			</section>
			<section className="max-w-screen-xl px-6 w-full mx-auto pb-16">
				<div className="grid grid-cols-3 gap-6">
					{articles.map(({ fields: article }) => (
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
