import BlogCard from "@/app/components/blogCard";
import { getBlogArticle, getLatestArticles } from "../../services/contentful";

const latestArticles = await getLatestArticles(3);

export default async function BlogArticle({ params: { blogId } }) {
  const blogArticle = await getBlogArticle(blogId);

  return (
    <main>
      <div className="mt-12 grid grid-cols-3 gap-x-6 gap-y-12">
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
    </main>
  );
}
