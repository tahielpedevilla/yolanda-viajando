import Image from "next/image";
import Link from "next/link";

export default function BlogCard({ title, label, img, date, href }) {
  return (
    <Link
      href={href}
      className="flex bg-white transition-shadow duration-300 flex-col border border-[#E6E6E6] rounded-[20px] overflow-hidden hover:shadow-[24px_36px_64px_rgba(77,77,77,0.15)]"
    >
      <div className="relative">
        <Image
          src={img}
          alt={title}
          width={325}
          height={268}
          className="w-full"
        />
      </div>
      <div className="p-5">
        <h3 className="text-[#121416] text-2xl font-medium line-clamp-2">
          {title}
        </h3>
        <div className="flex items-center justify-between mt-4">
          <div className="rounded-full py-2 px-4 text-[#482BE7] font-medium bg-[#F5F3FF] text-xs">
            {label}
          </div>
          <span className="text-[#6C757D] text-xs">{date}</span>
        </div>
      </div>
    </Link>
  );
}
