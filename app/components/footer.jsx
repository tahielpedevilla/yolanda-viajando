"use client"

import Image from "next/image"
import Link from "next/link"
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouYubeIcon } from "./icons"
import NewsletterForm from "./newsletterForm"

export default function Footer() {
	return (
		<footer className="bg-[#FFFFFF] border-t border-t-[#EDECF4]">
			<div className="pt-11 pb-20 max-w-screen-xl px-6 flex-col lg:flex-row flex lg:items-center lg:justify-between w-full mx-auto gap-8 lg:gap-0">
				<div className="flex flex-col order-2 lg:order-none">
					<Link href="/">
						<Image src="/logo.svg" alt="logo" width={130} height={40} />
					</Link>
					<p className="mt-4 text-[#6C757D]">¡Te espero en España! 🇪🇸✨</p>
				</div>
				<div className="flex flex-col">
					<nav className="text-[#1E0E62]">
						<ul className="flex items-center gap-8">
							<li>
								<Link href="/sobre-mi">Sobre Mí</Link>
							</li>
							<li>
								<Link href="/asesorias">Asesorías</Link>
							</li>
							<li>
								<Link href="/blog">Blog</Link>
							</li>
						</ul>
					</nav>
					<div className="flex items-center gap-4 mt-4">
						<a
							href="https://wa.me/34645469383"
							target="_blank"
							className="border border-[#EBEFF6] rounded-md p-1"
						>
							<WhatsAppIcon className="text-[#482BE7]" />
						</a>
						<a
							href="https://www.youtube.com/@yolandaviajando"
							target="_blank"
							className="border border-[#EBEFF6] rounded-md p-1"
						>
							<YouYubeIcon className="text-[#482BE7]" />
						</a>
						<a
							href="https://www.instagram.com/yolandaviajando"
							target="_blank"
							className="border border-[#EBEFF6] rounded-md p-1"
						>
							<InstagramIcon className="text-[#482BE7]" />
						</a>
						<a
							href="https://www.facebook.com/yolandaviajando"
							target="_blank"
							className="border border-[#EBEFF6] rounded-md p-1"
						>
							<FacebookIcon className="text-[#482BE7]" />
						</a>
					</div>
				</div>
				<div className="flex flex-col">
					<p className="text-[#1E0E62]">Suscribete a nuestro newsletter</p>
					<NewsletterForm />
				</div>
			</div>
		</footer>
	)
}
