"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import Button from "./button"

export default function MenuMobile() {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

	function toggleMenuMobile() {
		setIsMobileMenuOpen(!isMobileMenuOpen)
	}

	useEffect(() => {
		if (isMobileMenuOpen) {
			document.body.style.overflow = "hidden"
		} else {
			document.body.style.overflow = "auto"
		}
	}, [isMobileMenuOpen])

	return (
		<>
			<header
				className={`absolute lg:hidden left-0 right-0 top-0 py-4 max-w-screen-xl px-6 flex items-center justify-between w-full mx-auto ${
					isMobileMenuOpen ? "z-[100]" : "z-0"
				}`}
			>
				<Link href="/" className="lg:hidden" onClick={toggleMenuMobile}>
					<Image src="/logo-white.svg" alt="logo" width={130} height={40} />
				</Link>
				<button
					className="flex items-center lg:hidden justify-center bg-transparent relative"
					onClick={toggleMenuMobile}
				>
					{isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
				</button>
			</header>
			{isMobileMenuOpen && (
				<>
					<nav className="flex justify-center text-[#FBFBFB] max-w-[100vw] bg-[#1E0E62] fixed left-0 backdrop-blur-md mx-auto container px-6 py-6 right-0 bottom-0 top-0 z-50 items-center flex-col h-screen font-medium lg:hidden">
						<NavItemMobile toggleMenuMobile={toggleMenuMobile} path="/sobre-mi" name="Sobre mí" />
						<NavItemMobile toggleMenuMobile={toggleMenuMobile} path="/asesorias" name="Asesorías" />
						<NavItemMobile toggleMenuMobile={toggleMenuMobile} path="/blog" name="Blog" />
						<Link href="/contact" className="mt-14">
							<Button variant="yellow" size="large" className="px-20">
								Escríbeme
							</Button>
						</Link>
					</nav>
				</>
			)}
		</>
	)
}

function NavItemMobile({ path, name, toggleMenuMobile }) {
	return (
		<a
			href={path}
			className="border-b border-[#3D2A8F] py-6 w-full text-center text-xl"
			onClick={toggleMenuMobile}
		>
			{name}
		</a>
	)
}

function MenuIcon() {
	return (
		<svg width="22" height="19" viewBox="0 0 22 19" fill="none" xmlns="http://www.w3.org/2000/svg">
			<line
				x1="21"
				y1="1.89062"
				x2="0.998241"
				y2="1.89062"
				stroke="#1E0E62"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<line
				x1="21"
				y1="9.92578"
				x2="0.998241"
				y2="9.92578"
				stroke="#1E0E62"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<line
				x1="21"
				y1="17.8906"
				x2="0.998241"
				y2="17.8906"
				stroke="#1E0E62"
				strokeWidth="2"
				strokeLinecap="round"
			/>
		</svg>
	)
}

function CloseIcon() {
	return (
		<svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
			<rect
				x="1.48145"
				y="0.888672"
				width="26.1889"
				height="2.09511"
				rx="1.04756"
				transform="rotate(45 1.48145 0.888672)"
				fill="white"
			/>
			<rect
				x="20"
				y="2.37109"
				width="26.1889"
				height="2.09511"
				rx="1.04756"
				transform="rotate(135 20 2.37109)"
				fill="white"
			/>
		</svg>
	)
}
