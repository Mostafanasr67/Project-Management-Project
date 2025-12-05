import { useRef } from "react";

export default function ProjectDetails({ project, onClick, onClear, onDelete }) {
	const taskInput = useRef();

	return (
		<main className="w-3/4 p-8 h-[calc(100vh-1rem)] flex items-start justify-start">
			<div className="w-full h-full p-10 flex flex-col mt-10 text-2xl">
				<div className="flex items-center gap-4 justify-between">
					<h2 className="text-5xl font-bold mb-7">{project.title}</h2>
					<button onClick={onDelete} className="w-28 text-black font-semibold py-3 rounded-lg text-2xl">
						Delete
					</button>
				</div>

				<p className="text-2xl text-gray-400 font-bold mb-10">
					{project.dueDate}
				</p>
				<p className="text-2xl text-gray-700 border-b-2 pb-4 whitespace-pre-wrap">
					{project.description}
				</p>

				<h2 className="text-4xl font-bold mb-7 mt-5">Tasks</h2>
				<div className="flex items-center gap-4">
					<input
						ref={taskInput}
						type="text"
						className="w-1/2 bg-gray-300 text-gray-700 p-4 text-lg rounded-lg outline-none"
					/>
					<button
						onClick={() => {
							const val = taskInput.current.value;
							if (!val) return;
							onClick(val);
							taskInput.current.value = "";
						}}
						className="w-28 text-black font-semibold py-3 rounded-lg text-lg"
					>
						Add Task
					</button>
				</div>
				<div>
					{project.tasks && project.tasks.length > 0 ? (
						project.tasks.map((task, idx) => (
							<div
								className="flex items-center gap-4 justify-between bg-gray-100 p-6 mt-10 w-3/4"
								key={idx}
							>
								<p>{task}</p>
								<button
									onClick={() => onClear(idx)}
									className="text-sm text-red-600 font-semibold"
								>
									Clear
								</button>
							</div>
						))
					) : (
						<p className="mt-5">This project doesn't have any tasks yet.</p>
					)}
				</div>
			</div>
		</main>
	);
}
