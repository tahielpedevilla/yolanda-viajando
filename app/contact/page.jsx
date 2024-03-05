import Link from "next/link"
import ContactPlane from "../components/contactPlane"
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouYubeIcon } from "../components/icons"
import Passport from "../components/passport"
import ContactForm from "../components/contactForm"

export default function Contact() {
	return (
		<main className="relative">
			<ContactPlane />
			<Passport />
			<section className="bg-[url('/bg-contact.webp')] bg-cover bg-center">
				<div className="max-w-screen-xl px-6 w-full mx-auto pt-6 lg:pt-20 pb-12 lg:pb-40">
					<div className="flex flex-col md:gap-6 md:flex-row justify-between">
						<div className="flex flex-1 flex-col mb-6 md:mb-0">
							<h1 className="font-recoleta text-[32px] lg:text-[56px] text-white">
								¡Es tiempo de <br /> comenzar!
							</h1>
							<svg
								className="lg:hidden"
								width="179"
								height="24"
								viewBox="0 0 179 24"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									fill-rule="evenodd"
									clip-rule="evenodd"
									d="M177.464 8.94883C142.009 2.68952 106.508 8.63555 71.2542 8.80976C47.9418 8.91393 24.5677 7.68753 1.28034 7.97377C0.582262 7.98488 0.0693186 9.35144 0.13563 11.038C0.202363 12.7245 0.822852 14.0808 1.52051 14.0697C24.8053 13.7836 48.1769 15.0101 71.4868 14.906C106.678 14.7346 142.11 8.78148 177.502 15.0335C178.204 15.1545 178.763 13.8978 178.755 12.2189C178.743 10.5401 178.162 9.08023 177.464 8.94883Z"
									fill="#F4A952"
								/>
							</svg>
							<svg
								className="-mt-2 ml-4 hidden lg:block"
								width="213"
								height="13"
								viewBox="0 0 213 13"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									fillRule="evenodd"
									clipRule="evenodd"
									d="M210.888 5.9296C168.972 -1.17617 126.566 3.91963 84.6593 3.25078C56.9483 2.79746 29.2115 1.01239 1.52377 0.741706C0.69369 0.736118 0.0351463 2.09011 0.0536096 3.77787C0.0725739 5.46561 0.761508 6.83642 1.59108 6.84202C29.2758 7.11276 57.0096 8.89788 84.7176 9.35125C126.549 10.0214 168.875 4.91687 210.715 12.0138C211.544 12.1516 212.254 10.9086 212.304 9.22977C212.35 7.55105 211.712 6.07766 210.888 5.9296Z"
									fill="#F4A952"
								/>
							</svg>
							<p className="text-white leading-relaxed mt-7 md:mt-10 max-w-[35ch]">
								Envíame un mensaje contándome tu caso y vamos a comenzar tu plan migratorio.
							</p>
						</div>
						<ContactForm />
					</div>
				</div>
			</section>
			<section className="max-w-screen-xl px-6 w-full mx-auto py-6 lg:py-20">
				<div className="flex flex-col items-center">
					<h2 className="font-recoleta text-center text-2xl lg:text-[40px] text-[#1E0E62]">
						¡Estemos en contacto!
					</h2>
					<svg
						width="203"
						height="19"
						viewBox="0 0 203 19"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
						className="lg:hidden"
					>
						<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M200.977 8.92895C161.026 1.78826 120.618 6.84856 80.6812 6.14471C54.2726 5.66825 27.8384 3.86004 1.45211 3.56622C0.66105 3.55994 0.034598 4.91336 0.0536032 6.60111C0.0730859 8.28885 0.730776 9.66021 1.52135 9.6665C27.9048 9.96036 54.3361 11.7686 80.7419 12.2451C120.607 12.9503 160.939 7.88113 200.818 15.0129C201.608 15.1514 202.284 13.909 202.33 12.2302C202.372 10.5516 201.763 9.07769 200.977 8.92895Z"
							fill="#F4A952"
						/>
					</svg>
					<svg
						width="368"
						height="11"
						viewBox="0 0 368 11"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
						className="hidden lg:block"
					>
						<path
							fillRule="evenodd"
							clipRule="evenodd"
							d="M365.474 3.9473C292.923 -2.61409 219.364 3.0353 146.744 2.9122C98.7246 2.81976 50.6777 1.39559 2.69586 1.48552C1.25734 1.49075 0.0983836 2.85363 0.108396 4.54154C0.119277 6.22943 1.2954 7.59158 2.73306 7.58637C50.7096 7.49653 98.7514 8.92079 146.766 9.01332C219.255 9.13874 292.675 3.48163 365.096 10.0352C366.531 10.1622 367.777 8.90963 367.887 7.22978C367.987 5.55008 366.901 4.08465 365.474 3.9473Z"
							fill="#F4A952"
						/>
					</svg>
					<div className="grid grid-cols-2 md:grid-cols-4 justify-center items-center gap-10 mt-7 lg:mt-14">
						<a
							href="https://wa.me/34645469383"
							target="_blank"
							className="border border-[#EBEFF6] rounded-2xl lg:rounded-md h-16 w-16 lg:h-36 lg:w-36 grid place-items-center"
						>
							<WhatsAppIcon className="text-[#482BE7] w-12 h-12 lg:w-[90px] lg:h-[90px]" />
						</a>
						<a
							href="https://www.youtube.com/@yolandaviajando"
							target="_blank"
							className="border border-[#EBEFF6] rounded-2xl lg:rounded-md h-16 w-16 lg:h-36 lg:w-36 grid place-items-center"
						>
							<YouYubeIcon className="text-[#482BE7] w-12 h-12 lg:w-[90px] lg:h-[90px]" />
						</a>
						<a
							href="https://www.instagram.com/yolandaviajando"
							target="_blank"
							className="border border-[#EBEFF6] rounded-2xl lg:rounded-md h-16 w-16 lg:h-36 lg:w-36 grid place-items-center"
						>
							<InstagramIcon className="text-[#482BE7] w-12 h-12 lg:w-[90px] lg:h-[90px]" />
						</a>
						<a
							href="https://www.facebook.com/yolandaviajando"
							target="_blank"
							className="border border-[#EBEFF6] rounded-2xl lg:rounded-md h-16 w-16 lg:h-36 lg:w-36 grid place-items-center"
						>
							<FacebookIcon className="text-[#482BE7] w-12 h-12 lg:w-[90px] lg:h-[90px]" />
						</a>
					</div>
				</div>
			</section>
		</main>
	)
}
