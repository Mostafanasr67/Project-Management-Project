import SideBar from "./SideBar";
import imageSrc from "../assets/no-projects.png";

export default function MainView({ onClick }) {
	return (
			<main className="w-3/4 p-8 h-[calc(100vh-1rem)] flex items-center justify-center">
				<div className="flex flex-col items-center justify-center space-y-6">
				<img
					src={imageSrc}
					alt="Project Management Illustration"
					className="w-24 mb-6"
				/>
				<h2 className="text-4xl font-bold mb-10 font-gray-800">
					No Projects Selected
				</h2>
				<h4 className="text-xl text-gray-600 mb-6">
					Select a project or get started with a new one
				</h4>
				<button
					onClick={onClick}
					className="text-2xl font-semibold bg-gray-800 hover:bg-gray-900 text-gray-100 py-4 px-6 rounded-lg"
				>
					Create new project
				</button>
			</div>
		</main>
	);
}
