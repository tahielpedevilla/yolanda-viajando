import localFont from "next/font/local";
import { DM_Sans } from "next/font/google"
import "./globals.css"
import Navbar from "./components/navbar"
import Footer from "./components/footer"

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dmsans" })
const recoleta = localFont({ src: "./recoleta-bold.ttf", variable: "--font-recoleta" });

export const metadata = {
	title: "Yolanda Viajando",
	description: "",
}

export default function RootLayout({ children }) {
	return (
		<html lang="es" className="scroll-smooth">
			<body className={`${dmSans.variable} ${recoleta.variable} font-dmsans antialiased`}>
				<Navbar />
				{children}
				<Footer />
			</body>
		</html>
	)
}
