import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ShinyText from "../animated_components/ShinyText";
import toast, { Toaster } from "react-hot-toast";
import Aurora from "../animated_components/aurora";
import { db } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const features = [
	{
		title: "Secure Database Integration",
		description:
			"All business models are built with robust SQL injection protection, ensuring your data is safe from malicious attacks.",
		icon: (
			<svg
				className="w-8 h-8 text-blue-500"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
				/>
			</svg>
		),
		badge: "SQL Injection Protection",
	},
	{
		title: "Scalable Architecture",
		description:
			"Grow your business with a model designed for scalability and performance.",
		icon: (
			<svg
				className="w-8 h-8 text-purple-500"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
				/>
			</svg>
		),
		badge: "Growth Ready",
	},
	{
		title: "Easy Management",
		description:
			"Intuitive dashboards and tools to manage your business efficiently.",
		icon: (
			<svg
				className="w-8 h-8 text-pink-500"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={1.5}
					d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
				/>
			</svg>
		),
		badge: "User Friendly",
	},
];

// Custom Toast Component with Aurora background
const AuroraToast = ({ message, visible }) => (
	<div
		className={`
			${visible ? 'animate-enter' : 'animate-leave'}
			relative overflow-hidden rounded-2xl p-6 max-w-md w-full shadow-2xl transform transition-all duration-500
		`}
		style={{
			background: 'rgba(255, 255, 255, 0.1)',
			backdropFilter: 'blur(20px)',
			border: '1px solid rgba(255, 255, 255, 0.2)',
			transform: visible ? 'translateX(0) scale(1)' : 'translateX(100%) scale(0.95)',
			opacity: visible ? 1 : 0,
		}}
	>
		{/* Aurora Background */}
		<div className="absolute inset-0 opacity-60 rounded-2xl overflow-hidden">
			<Aurora
				colorStops={["#7c3aed", "#a78bfa", "#c084fc"]}
				amplitude={0.8}
				blend={0.7}
				speed={2}
			/>
		</div>
		
		{/* Overlay for better text readability */}
		<div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl"></div>
		
		{/* Content */}
		<div className="relative z-10 flex items-center">
			<div className="flex-shrink-0 mr-3">
				<div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
					<svg
						className="w-5 h-5 text-white"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M5 13l4 4L19 7"
						/>
					</svg>
				</div>
			</div>
			<div className="flex-1">
				<p className="text-white font-cabinet font-semibold text-base drop-shadow-lg">
					{message}
				</p>
			</div>
		</div>
	</div>
);

// Custom toast function
const showAuroraToast = (message) => {
	toast.custom((t) => (
		<AuroraToast
			message={message}
			visible={t.visible}
		/>
	), {
		duration: 4000,
	});
};

const StartBusinessModal = ({ isOpen, onClose, triggerButton = null }) => {
	const [internalOpen, setInternalOpen] = useState(false);
	const [loading, setLoading] = useState(false);

	const modalIsOpen = isOpen !== undefined ? isOpen : internalOpen;
	const closeModal = onClose || (() => setInternalOpen(false));
	const openModal = () => setInternalOpen(true);

	return (
		<>
			<Toaster
				position="top-right"
				gutter={16}
			/>
			{/* Trigger Button - only show if no external trigger provided */}
			{!triggerButton && (
				<button
					onClick={openModal}
					className="inline-flex items-center px-8 py-4 bg-white text-black rounded-full font-cabinet font-medium text-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
				>
					Start Your Business
					<svg
						className="w-5 h-5 ml-2"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M17 8l4 4m0 0l-4 4m4-4H3"
						/>
					</svg>
				</button>
			)}

			{/* Modal */}
			<AnimatePresence>
				{modalIsOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
						onClick={closeModal}
					>
						<motion.div
							initial={{ opacity: 0, scale: 0.8, y: 20 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.8, y: 20 }}
							transition={{ type: "spring", duration: 0.5 }}
							className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
							onClick={(e) => e.stopPropagation()}
						>
							{/* Close Button */}
							<button
								onClick={closeModal}
								className="absolute top-6 right-6 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-200 z-10"
							>
								<svg
									className="w-5 h-5 text-gray-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M6 18L18 6M6 6l12 12"
									/>
								</svg>
							</button>

							{/* Modal Content */}
							<div className="p-8 md:p-12">
								<div className="text-center mb-10">
									<motion.div
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: 0.2 }}
										className="mb-6"
									>
										<ShinyText
											text="Start Your Business"
											colorScheme="purple"
											speed={3}
											className="text-4xl md:text-5xl font-bold font-outfit"
										/>
									</motion.div>
									<motion.p
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: 0.3 }}
										className="text-lg text-gray-600 max-w-2xl mx-auto font-jakarta"
									>
										Tell us about your business idea and we'll create a secure,
										scalable model.
									</motion.p>
								</div>

								{/* Business Form */}
								<motion.form
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.4 }}
									className="max-w-2xl mx-auto space-y-6"
									onSubmit={async (e) => {
										e.preventDefault();
										setLoading(true);
										
										try {
											const formData = new FormData(e.target);
											const businessData = {
												type: "start_business",
												businessName: formData.get('businessName'),
												industry: formData.get('industry'),
												name: formData.get('name'),
												email: formData.get('email'),
												phone: formData.get('phone'),
												budget: formData.get('budget'),
												description: formData.get('description'),
												status: "pending",
												priority: "high", // Business models get higher priority
												createdAt: serverTimestamp(),
												updatedAt: serverTimestamp()
											};

											await addDoc(collection(db, "quotes"), businessData);
											
											closeModal();
											showAuroraToast("✨ Form submitted! We'll contact you soon.");
										} catch (error) {
											console.error("Error submitting business model:", error);
											showAuroraToast("❌ Error submitting form. Please try again.");
										} finally {
											setLoading(false);
										}
									}}
								>
									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2 font-cabinet">
												Business Name
											</label>
											<input
												type="text"
												name="businessName"
												required
												className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-jakarta"
												placeholder="Your business name"
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2 font-cabinet">
												Industry
											</label>
											<select
												name="industry"
												required
												className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-jakarta"
											>
												<option value="">Select Industry</option>
												<option value="ecommerce">E-commerce</option>
												<option value="saas">SaaS</option>
												<option value="healthcare">Healthcare</option>
												<option value="finance">Finance</option>
												<option value="education">Education</option>
												<option value="other">Other</option>
											</select>
										</div>
									</div>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2 font-cabinet">
												Your Name
											</label>
											<input
												type="text"
												name="name"
												required
												className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-jakarta"
												placeholder="Full name"
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2 font-cabinet">
												Email
											</label>
											<input
												type="email"
												name="email"
												required
												className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-jakarta"
												placeholder="your@email.com"
											/>
										</div>
									</div>

									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2 font-cabinet">
												Mobile Number
											</label>
											<input
												type="tel"
												name="phone"
												required
												className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-jakarta"
												placeholder="+1 (555) 123-4567"
											/>
										</div>
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2 font-cabinet">
												Business Name
											</label>
											<input
												type="text"
												name="businessName"
												className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-jakarta"
												placeholder="Your business name"
											/>
										</div>
									</div>

									<div>
										<label className="block text-sm font-medium text-gray-700 mb-2 font-cabinet">
											Project Budget
										</label>
										<select
											name="budget"
											required
											className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-jakarta"
										>
											<option value="">Select Budget Range</option>
											<option value="5k-10k">$5K - $10K</option>
											<option value="10k-25k">$10K - $25K</option>
											<option value="25k-50k">$25K - $50K</option>
											<option value="50k+">$50K+</option>
										</select>
									</div>

									<div>
										<label className="block text-sm font-medium text-gray-700 mb-2 font-cabinet">
											Business Description
										</label>
										<textarea
											name="description"
											required
											rows={4}
											className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-jakarta resize-none"
											placeholder="Tell us about your business idea, goals, and what you want to achieve..."
										></textarea>
									</div>

									<div className="flex items-start space-x-3">
										<input
											type="checkbox"
											required
											className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
										/>
										<label className="text-sm text-gray-600 font-jakarta">
											I agree to receive communications about my project and
											understand that all data will be protected with{" "}
											<span className="font-semibold text-blue-600">
												SQL injection protection
											</span>{" "}
											and industry-standard security measures.
										</label>
									</div>

									<motion.div
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: 0.7 }}
										className="text-center pt-4"
									>
										<button
											type="submit"
											disabled={loading}
											className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-cabinet font-medium text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-500 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
										>
											{loading ? (
												<>
													<svg className="w-5 h-5 mr-2 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
														<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
													</svg>
													Submitting...
												</>
											) : (
												<>
													Submit Business Model Request
													<svg
														className="w-5 h-5 ml-2"
														fill="none"
														stroke="currentColor"
														viewBox="0 0 24 24"
													>
														<path
															strokeLinecap="round"
															strokeLinejoin="round"
															strokeWidth={2}
															d="M17 8l4 4m0 0l-4 4m4-4H3"
														/>
													</svg>
												</>
											)}
										</button>
									</motion.div>
								</motion.form>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};

export default StartBusinessModal;
