import React, { useRef, useEffect } from "react";

const techStack = [
	{
		name: "React",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
		desc: "Lightning-fast UI development.",
	},
	{
		name: "Firebase",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
		desc: "Realtime backend & auth.",
	},
	{
		name: "Supabase",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
		desc: "Open source Firebase alternative.",
	},
	{
		name: "Node.js",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
		desc: "Backend JavaScript.",
	},
	{
		name: "Tailwind CSS",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
		desc: "Utility-first styling.",
	},
	{
		name: "Vite",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg",
		desc: "Blazing fast dev server.",
	},
	{
		name: "WordPress",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg",
		desc: "Flexible CMS for any site.",
	},
	{
		name: "Wix",
		icon: "https://cdn-icons-png.flaticon.com/512/5968/5968770.png",
		desc: "Easy drag-and-drop websites.",
	},
	{
		name: "Shopify",
		icon: "https://cdn-icons-png.flaticon.com/512/5968/5968919.png",
		desc: "E-commerce made simple.",
	},
	{
		name: "AWS",
		icon: "https://cdn-icons-png.flaticon.com/512/14777/14777106.png",
		desc: "Cloud hosting & scalability.",
	},
	{
		name: "Supabase",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
		desc: "Open source Firebase alternative.",
	},
	{
		name: "Node.js",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
		desc: "Backend JavaScript runtime.",
	},
	{
		name: "Adobe Photoshop",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg",
		desc: "Professional graphic design.",
	},
	{
		name: "Adobe Illustrator",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
		desc: "Vector graphics & branding.",
	},
	{
		name: "Figma",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
		desc: "Collaborative UI/UX design.",
	},
	{
		name: "Adobe Premiere Pro",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-plain.svg",
		desc: "Professional video editing.",
	},
	{
		name: "Adobe After Effects",
		icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg",
		desc: "Motion graphics & VFX.",
	},
];

const MagicWeUseSection = () => {
	const marqueeRef = useRef(null);

	useEffect(() => {
		const marquee = marqueeRef.current;
		let animationFrame;
		let scrollAmount = 0;
		const speed = 1; // px per frame
		function animate() {
			if (marquee) {
				scrollAmount += speed;
				if (scrollAmount >= marquee.scrollWidth / 2) {
					scrollAmount = 0;
				}
				marquee.scrollLeft = scrollAmount;
			}
			animationFrame = requestAnimationFrame(animate);
		}
		animate();
		return () => cancelAnimationFrame(animationFrame);
	}, []);

	// Duplicate techStack for seamless loop
	const techs = [...techStack, ...techStack];

	return (
		<section className="w-full py-20 bg-white flex flex-col items-center justify-center">
			<div className="max-w-6xl w-full mx-auto px-4">
				<div className="text-center mb-12">
					<h2 className="text-4xl sm:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500">
						Magic We Use
					</h2>
					<p className="text-lg text-gray-600 max-w-2xl mx-auto">
						Our digital toolkit powers every project with speed, security, and
						style.
					</p>
					<div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-6"></div>
				</div>
				<div
					ref={marqueeRef}
					className="overflow-x-hidden whitespace-nowrap w-full relative"
					style={{
						WebkitMaskImage:
							"linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
					}}
				>
					<div className="inline-flex">
						{techs.map((tech, idx) => (
							<div
								key={tech.name + idx}
								className="flex flex-col items-center mx-6"
								style={{ width: "auto" }}
							>
								<img
									src={tech.icon}
									alt={tech.name}
									className="w-20 h-20 mb-2 object-contain"
									style={{ width: "80px", height: "80px" }}
								/>
								<h3 className="text-base font-semibold text-gray-800 mb-0">
									{tech.name}
								</h3>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default MagicWeUseSection;
