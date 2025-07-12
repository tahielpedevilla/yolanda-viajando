import Image from "next/image"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"
import { getBlogArticle, getLatestArticles } from "../../services/contentful"
import BlogCard from "@/app/components/blogCard"
import { unstable_noStore as noStore } from 'next/cache';

export default async function BlogArticle({ params: { blogId } }) {
	noStore()
	
	const latestArticles = await getLatestArticles(3)
	const blogArticle = await getBlogArticle(blogId)
 
	// to update repository
	return (
		<main>
			<section className="max-w-screen-xl gap-12 px-6 w-full mx-auto pt-6 pb-8 md:pt-20 md:pb-16">
				<div className="flex flex-col md:gap-8 md:flex-row items-center justify-between w-full">
					<div className="flex flex-col flex-1 w-full">
						<h1 className="font-recoleta leading-snug md:text-center lg:max-w-[24ch] lg:mx-auto text-[32px] lg:text-[56px] text-[#1E0E62]">
							{blogArticle.fields.title}
						</h1>
						<div className="w-full md:justify-center mt-6 flex items-center gap-4">
							{blogArticle.fields.tags?.map((tag) => (
								<div
									key={tag}
									className="rounded-full py-2 px-4 text-[#482BE7] font-medium bg-[#F5F3FF] text-sm"
								>
									{tag}
								</div>
							))}
						</div>
						{blogArticle.fields.banner && <div className="w-full h-80 lg:h-[500px] relative rounded-[20px] mt-16 overflow-hidden">
							<Image
								src={`https:${blogArticle.fields.banner.fields.file.url}`}
								alt={blogArticle.fields.title}
								className="object-cover"
								fill
							/>
						</div>}
					</div>
				</div>
			</section>
			<section className="max-w-screen-xlgap-12 px-6 w-full mx-auto [&>hr]:mb-8 [&>p]:mb-8 [&>h2]:font-extrabold [&>h3]:font-extrabold [&>h2]:text-4xl [&>h3]:text-3xl [&>h2]:mb-4 [&>ul>li]:mb-4 [&>*>a]:underline [&>h3]:mb-4 md:max-w-prose text-[#151439]">
				{documentToReactComponents(blogArticle.fields.content)}
			</section>
			<section className="max-w-screen-xl px-6 flex flex-col justify-center w-full mx-auto py-6 md:py-20">
				<h2 className="font-recoleta text-2xl lg:text-[40px] text-[#1E0E62]">
					Lee más de nuestro Blog
				</h2>
				<div className="mt-6 md:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4 md:gap-y-12">
					{latestArticles.map(({ fields: article }) => (
						<BlogCard
							title={article.title}
							label={article.tags?.[0]||""}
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
