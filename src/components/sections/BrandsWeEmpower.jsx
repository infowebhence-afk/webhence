import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, getDocs } from "firebase/firestore";

const BrandsWeEmpower = () => {
	const [images, setImages] = useState([]);

	useEffect(() => {
		const fetchImages = async () => {
			try {
				const querySnapshot = await getDocs(collection(db, "brandImages"));
				const imgs = querySnapshot.docs.map(doc => doc.data().imageUrl).filter(Boolean);
				setImages(imgs);
			} catch (err) {
				setImages([]);
			}
		};
		fetchImages();
	}, []);

	return (
		<section
			id="brands-section"
			className="w-full h-full h-auto py-12 sm:py-20 md:py-24 bg-white text-gray-900 relative overflow-hidden flex items-center justify-center"
		>
			<div className="max-w-7xl mx-auto px-2 sm:px-4 relative z-10 w-full">
				<div className="text-center mb-10 sm:mb-20 px-2">
					<h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-black-700">
						Brands We Empower
					</h2>
					<div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
					<p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-700 max-w-xl sm:max-w-3xl mx-auto">
						We're proud to collaborate with forward-thinking brands across
						industries, helping them achieve digital excellence and market
						leadership.
					</p>
				</div>
				<div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:justify-center sm:items-center sm:gap-8 w-full">
					{images.map((url, index) => (
						<img
							key={index}
							src={url}
							alt="Brand logo"
							className="w-24 h-20 sm:w-32 sm:h-32 lg:w-32 lg:h-62 object-contain flex-shrink-0 max-w-full max-h-full transition-all duration-300 mx-auto"
						/>
					))}
				</div>
			</div>
		</section>
	);
}
export default BrandsWeEmpower;
