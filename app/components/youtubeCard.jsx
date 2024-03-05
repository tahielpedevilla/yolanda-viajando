import Image from "next/image";

export default function YouTubeCard({ title, img, id }) {
  return (
    <a
      target="_blank"
      href={`https://www.youtube.com/watch?v=${id}`}
      className="flex flex-col"
    >
      <Image
        src={img}
        alt={title}
        width={662}
        height={397}
        className="rounded-[24px]"
      />
      <p className="text-[#1E0E62] mt-2 md:mt-4 line-clamp-1 text-xs lg:text-base">
        {title}
      </p>
    </a>
  );
}
