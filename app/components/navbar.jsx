import MenuMobile from "./menuMobile"
import Image from "next/image"
import Link from "next/link"
import Button from "./button"

export default function Navbar() {
	return (
		<header
			className={`border-b backdrop-filter backdrop-blur-md transition-all duration-300 bg-[#fbfbfbc6] border-b-[#EDECF4] py-4 sticky top-0 left-0 right-0 z-[9999]`}
		>
			<div className="max-w-screen-xl px-6 flex items-center justify-between w-full mx-auto">
				<Link href="/">
					<Image src="/logo.svg" alt="logo" width={130} height={40} className="relative z-10" />
				</Link>
				<nav className="hidden lg:block">
					<ul className="flex items-center gap-10 text-[#1E0E62]">
						<li>
							<Link
								href="/sobre-mi"
								className="px-6 py-3 rounded-full transition-all hover:bg-[#F5F3FF]"
							>
								Sobre mí
							</Link>
						</li>
						<li>
							<Link
								href="/asesorias"
								className="px-6 py-3 rounded-full transition-all hover:bg-[#F5F3FF]"
							>
								Asesorías
							</Link>
						</li>
						<li>
							<Link
								href="/blog"
								className="px-6 py-3 rounded-full transition-all hover:bg-[#F5F3FF]"
							>
								Blog
							</Link>
						</li>
					</ul>
				</nav>
				<Link href="/contact" className="hidden lg:block">
					<Button size="default" variant="outline">
						Escríbeme
					</Button>
				</Link>
				<MenuMobile />
			</div>
		</header>
	)
}
