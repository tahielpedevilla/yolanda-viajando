import MenuMobile from "./menuMobile"
import Image from "next/image"
import Link from "next/link"
import Button from "./button"

export default function Navbar() {
	return (
		<header className="border-b border-b-[#EDECF4] bg-[#FBFBFB]">
			<div className="py-8 max-w-screen-xl px-6 flex items-center justify-between w-full mx-auto">
				<Link href="/">
					<Image src="/logo.svg" alt="logo" width={130} height={40} />
				</Link>
				<nav>
					<ul className="flex items-center gap-10 text-[#1E0E62]">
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
				<Button size="default" variant="outline">
					Escríbeme
				</Button>
				<MenuMobile />
			</div>
		</header>
	)
}
