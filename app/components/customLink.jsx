"use client"

import { forwardRef } from "react"
import { cva } from "class-variance-authority"
import { twMerge } from "tailwind-merge"
import clsx from "clsx"

const variants = cva(
	[
		"inline-flex",
		"items-center",
		"justify-center",
		"relative",
		"cursor-pointer",
		"disabled:cursor-not-allowed",
		"rounded-full",
		"outline-none",
		"focus:scale-[0.98]",
		"transition-all",
	],
	{
		variants: {
			variant: {
				primary: [
					"bg-[#482BE7]",
					"text-white",
					"shadow",
					"hover:bg-[#1E0E62]",
					"disabled:bg-[#482BE7]/50",
					"disabled:shadow",
					"ring-offset-2",
					"focus-visible:ring-2",
					"ring-[#482BE7]/70",
				],
				secondary: [
					"bg-[#F4A952]",
					"text-[#1E0E62]",
					"shadow",
					"hover:shadow-md",
					"disabled:bg-[#482BE7]/50",
					"disabled:shadow",
					"ring-offset-2",
					"focus-visible:ring-2",
					"ring-inherit",
				],
				tertiary: [
					"bg-transparent",
					"text-[#1E0E62]",
					"hover:bg-[#F4A952]",
					"disabled:bg-gray-50",
					"border",
					"border-[#1E0E62]",
					"ring-offset-2",
					"focus-visible:ring-2",
					"ring-[#1E0E62]",
				],
				yellow: [
					"bg-[#F4A952]",
					"text-[#1E0E62]",
					"hover:bg-[#F4A952]",
					"disabled:bg-gray-50",
					"border",
					"border-[#1E0E62]",
					"ring-offset-2",
					"focus-visible:ring-2",
					"ring-[#1E0E62]",
				],
				outline: [
					"bg-transparent",
					"text-[#1E0E62]",
					"hover:bg-[#1E0E62]",
					"hover:text-[#FBFBFB]",
					"disabled:bg-gray-50",
					"border",
					"border-[#1E0E62]",
					"ring-offset-2",
					"focus-visible:ring-2",
					"ring-[#1E0E62]",
				],
				link: [
					"font-light",
					"text-[#ffffff]",
					"hover:text-[#ffffff]",
					"disabled:text-[#ffffff]/50",
					"disabled:no-underline",
					"underline",
					"underline-offset-4",
					"ring-[#ffffff]",
					"focus-visible:ring-1",
				],
			},
			size: {
				small: ["text-sm", "py-1", "px-4"],
				default: ["text-base", "py-2", "px-8"],
				large: ["text-lg", "py-4", "px-8"],
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "default",
		},
	},
)

const loading = cva(["absolute", "inline-flex", "items-center"], {
	variants: {
		variant: {
			primary: ["border-white"],
			secondary: ["border-gray-950"],
			destructive: ["border-white"],
			ghost: ["border-gray-950"],
			link: ["border-indigo-500"],
		},
	},
})

const Loading = ({ variant }) => (
	<div className={loading({ variant })}>
		<div className="w-4 h-4 rounded-full border-2 border-b-transparent animate-spin border-[inherit]" />
	</div>
)

const CustomLink = forwardRef(
	({ className, children, variant, size, loading, href, withArrow, ...rest }, ref) => (
		<a
			href={href}
			ref={ref}
			className={twMerge(clsx(variants({ variant, size, className })))}
			{...rest}
		>
			{loading && <Loading variant={variant} />}
			<span
				className={clsx("transition flex items-center gap-4", {
					"opacity-0": loading,
					"opacity-100": !loading,
				})}
			>
				{children}
				{withArrow && <Arrow />}
			</span>
		</a>
	),
)

const Arrow = () => {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
			<path
				d="M8.33301 20H31.6663M31.6663 20L21.6663 30M31.6663 20L21.6663 10"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
}

CustomLink.displayName = "CustomLink"

export default CustomLink
