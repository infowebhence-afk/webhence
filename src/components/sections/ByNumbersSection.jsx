import React, { useEffect, useRef, useState } from "react";

const counters = [
	{ label: "Projects Delivered", value: 120 },
	{ label: "Happy Clients", value: 60 },
	{ label: "Years Experience", value: 7 },
	{ label: "Range of Service", value: 47 },
];

const Counter = ({ value, label }) => {
	const [count, setCount] = useState(0);
	const ref = useRef();
	const [hasAnimated, setHasAnimated] = useState(false);

	useEffect(() => {
		const observer = new window.IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && !hasAnimated) {
					setHasAnimated(true);
					let current = 0;
					const step = Math.ceil(value / 60);
					const interval = setInterval(() => {
						current += step;
						if (current >= value) {
							setCount(value);
							clearInterval(interval);
						} else {
							setCount(current);
						}
					}, 16);
				}
			},
			{ threshold: 0.3 }
		);
		if (ref.current) {
			observer.observe(ref.current);
		}
		return () => {
			if (ref.current) observer.unobserve(ref.current);
		};
	}, [value, hasAnimated]);

	return (
		<div
			ref={ref}
			className="flex flex-col items-center justify-center bg-white rounded-2xl shadow-lg p-8 m-2 min-w-[120px]"
		>
			<span className="text-4xl sm:text-6xl font-extrabold text-black mb-2">
				{count}+
			</span>
			<span className="text-base sm:text-lg text-gray-700 font-medium text-center">
				{label}
			</span>
		</div>
	);
};

const ByNumbersSection = () => (
	<section className="w-full py-20 bg-white flex flex-col items-center justify-center">
		<div className="max-w-5xl w-full mx-auto px-4">
			<div className="text-center mb-12">
				<h2 className="text-3xl sm:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500">
					By Numbers
				</h2>
				<p className="text-lg text-gray-600 max-w-xl mx-auto">
					Our impact in numbers, showing our journey and achievements.
				</p>
				<div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-6"></div>
			</div>
			<div className="flex flex-wrap justify-center gap-6">
				{counters.map((counter) => (
					<Counter
						key={counter.label}
						value={counter.value}
						label={counter.label}
					/>
				))}
			</div>
		</div>
	</section>
);

export default ByNumbersSection;
