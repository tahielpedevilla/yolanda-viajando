import BlogCard from "../components/blogCard"
import { getLatestArticles } from "../services/contentful"
import { unstable_noStore as noStore } from 'next/cache';

export default async function Blog() {
	noStore()
	const articles = await getLatestArticles()

	return (
		<main>
			<section className="max-w-screen-xl gap-12 px-6 w-full mx-auto py-6 lg:py-20">
				<div className="flex flex-col lg:items-center">
					<h1 className="lg:text-center text-[32px] lg:text-[56px] text-[#1E0E62] leading-normal font-recoleta">
						Explora mi blog
					</h1>
					<svg
						width="205"
						height="26"
						viewBox="0 0 205 26"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
						className="lg:hidden"
					>
						<path
							fill-rule="evenodd"
							clipRule="evenodd"
							d="M203.179 9.78987C162.625 3.76032 121.941 9.93999 81.5761 10.3445C54.8843 10.601 28.1306 9.52695 1.46627 9.96539C0.666952 9.98106 0.0707413 11.3514 0.135647 13.038C0.201034 14.7246 0.902593 16.0772 1.70143 16.0615C28.3628 15.6232 55.1136 16.6974 81.8025 16.4411C122.095 16.0398 162.702 9.8534 203.182 15.8761C203.985 15.9926 204.633 14.7319 204.635 13.0524C204.632 11.3732 203.977 9.91675 203.179 9.78987Z"
							fill="#F4A952"
						/>
					</svg>
					<svg
						width="381"
						height="10"
						viewBox="0 0 381 10"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
						className="hidden lg:block"
					>
						<path
							fillRule="evenodd"
							clipRule="evenodd"
							d="M378.368 3.42093C303.43 -3.09807 227.445 2.59444 152.433 2.51385C102.832 2.44951 53.2028 1.05346 3.64031 1.17148C2.1544 1.17754 0.956471 2.54112 0.965826 4.22904C0.976077 5.91694 2.19015 7.27841 3.67517 7.27236C53.2322 7.15444 102.856 8.55059 152.452 8.61502C227.329 8.69801 303.171 2.99786 377.973 9.50908C379.456 9.63527 380.744 8.38196 380.858 6.70202C380.963 5.02224 379.842 3.55744 378.368 3.42093Z"
							fill="#F4A952"
						/>
					</svg>
				</div>
			</section>
			<section className="max-w-screen-xl px-6 w-full mx-auto pb-16">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{articles.map(({ fields: article }) => (
						<BlogCard
							title={article.title}
							label={article.tags?.[0] || ""}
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
