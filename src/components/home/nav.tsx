import { useNavigate } from "@tanstack/react-router";
import { HHButton } from "#/components/hh/button";
import { HHLogo } from "#/components/hh/logo";
import { NAV_LINKS, SiteLink } from "./site-links";

interface NavProps {
	showLinks?: boolean;
	rightElement?: React.ReactNode;
}

export function Nav({ showLinks = true, rightElement }: NavProps) {
	const navigate = useNavigate();

	return (
		<header
			className="fixed top-0 left-0 right-0 z-50 flex items-center h-16 px-[5%] border-b"
			style={{
				background: "rgba(250, 249, 246, 0.82)",
				backdropFilter: "blur(16px)",
				borderColor: "var(--hh-border)",
			}}
		>
			<button
				type="button"
				className="cursor-pointer"
				onClick={() => navigate({ to: "/" })}
				aria-label="HandHub home"
			>
				<HHLogo
					theme="light"
					height={28}
					className="hidden min-[360px]:block"
				/>
				<HHLogo
					theme="light"
					variant="mark"
					height={30}
					className="min-[360px]:hidden"
				/>
			</button>

			{showLinks && (
				<nav
					className="hidden lg:flex gap-7 ml-12"
					aria-label="Main navigation"
				>
					{NAV_LINKS.map((link) => (
						<SiteLink
							key={link.label}
							link={link}
							className="text-[13.5px]"
							style={{ color: "var(--hh-txt2)" }}
						/>
					))}
				</nav>
			)}

			<div className="ml-auto flex items-center gap-2 sm:gap-3">
				{rightElement ? (
					rightElement
				) : (
					<>
						<HHButton
							variant="ghost"
							size="sm"
							pill
							className="px-3 sm:px-4"
							onClick={() => navigate({ to: "/signin" })}
						>
							Sign in
						</HHButton>
						<HHButton
							size="sm"
							pill
							className="px-3 sm:px-4"
							onClick={() => navigate({ to: "/signup" })}
						>
							<span className="sm:hidden">Sign up</span>
							<span className="hidden sm:inline">Get started free</span>
						</HHButton>
					</>
				)}
			</div>
		</header>
	);
}
