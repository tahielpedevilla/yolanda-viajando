import { getBlogArticle, getLatestArticles,} from "../../services/contenful"

const latestArticles = await getLatestArticles(3)

export default async  function BlogArticle({params: {blogId}}) {
	
	const consultances = await getBlogArticle(blogId)

	return (
		<main>
            blog
		</main>
	)
}