import { useRef, useImperativeHandle, forwardRef } from "react";

const ProjectForm = forwardRef(function ProjectForm({onClick},ref) {
	const title = useRef();
	const description = useRef();
	const dueDate = useRef();

	useImperativeHandle(ref, () => ({
		getTitle: () => title.current.value,
		getDescription: () => description.current.value,
		getDueDate: () => dueDate.current.value,
	}));

	function handleCancel() {
		title.current.value = "";
		description.current.value = "";
		dueDate.current.value = "";
	}

	return (
		<main className="w-3/4 p-8 h-[calc(100vh-1rem)] flex items-start justify-start">
			<form className="w-full h-full p-10 flex flex-col mt-10 text-2xl">
				<div className="flex justify-end gap-4 mt-6">
					<button
						type="button"
						onClick={handleCancel}
						className=" text-black py-3 px-8 rounded-lg border-0 text-xl"
					>
						Cancel
					</button>
					<button
						type="button"
						onClick={onClick}
						className="bg-black text-white py-3 px-10 rounded-lg text-xl"
					>
						Save
					</button>
				</div>
				<div>
					<div className="mb-8">
						<label className="block text-gray-600 mb-3 uppercase text-xl font-semibold">
							Title
						</label>
						<input
							type="text"
							ref={title}
							className="w-full bg-gray-300 text-gray-700 p-4 text-lg rounded-lg outline-none"
						/>
					</div>

					<div className="mb-8">
						<label className="block text-gray-600 mb-3 uppercase text-xl font-semibold">
							Description
						</label>
						<textarea
							ref={description}
							className="w-full bg-gray-300 text-gray-700 p-4 text-lg rounded-lg outline-none min-h-[160px] resize-none"
						/>
					</div>

					<div className="mb-8">
						<label className="block text-gray-600 mb-3 uppercase text-xl font-semibold">
							Due Date
						</label>
						<input
							type="date"
							ref={dueDate}
							className="w-full bg-gray-300 text-gray-700 p-4 text-lg rounded-lg outline-none"
						/>
					</div>
				</div>
			</form>
		</main>
	);
});

export default ProjectForm;
