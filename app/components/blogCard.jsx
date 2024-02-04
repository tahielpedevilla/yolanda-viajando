import Image from "next/image"
import Link from "next/link"
import Button from "./button";

export default function BlogCard({ title, label, img, href, date }) {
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
