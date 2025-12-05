import MainView from "./MainView";
import ProjectDetails from "./ProjectDetails";
import ProjectForm from "./ProjectForm";
import { useState, useRef } from "react";

export default function SideBar() {
	const form = useRef();

	const [isEmpty, setIsEmpty] = useState(true);
	const [myProjects, setMyProjects] = useState([]);
	const [targetProject, setTargetProject] = useState(null);

	function handleAddProject() {
		setTargetProject(null);
		setIsEmpty(false);
	}

	function titleCase(str) {
		if (!str) return "";
		return str
			.trim()
			.split(/\s+/)
			.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
			.join(" ");
	}

	function handleSaveProject() {
		if (!form.current) return;
		const newProj = {
			id: Date.now(),
			title: titleCase(form.current.getTitle()),
			description: form.current.getDescription(),
			dueDate: form.current.getDueDate(),
			tasks: [],
		};
		setMyProjects((prev) => [...prev, newProj]);
		setIsEmpty(true);
	}

	function showDetails(id) {
		setTargetProject(myProjects.find((project) => project.id === id));
		setIsActive(true);

	}

	function handleAddTask(newTask) {
		if (!targetProject) return;
		
		setMyProjects((prev) =>
			prev.map((p) =>
				p.id === targetProject.id ? { ...p, tasks: [...(p.tasks || []), newTask] } : p
			)
		);
		
		setTargetProject((prev) => ({ ...prev, tasks: [...(prev.tasks || []), newTask] }));
	}

	function handleDeleteProject() {
		if (!targetProject) return;
		const updatedProjects = myProjects.filter((project) => project.id !== targetProject.id);
		setMyProjects(updatedProjects);
		
		setTargetProject(null);
	}

	function handleDeleteTask(taskIndex) {
		if (!targetProject) return;
		setMyProjects((prev) =>
			prev.map((project) => {
				if (project.id === targetProject.id) {
					const updatedTasks = (project.tasks || []).filter((_, i) => i !== taskIndex);
					return { ...project, tasks: updatedTasks };
				}
				return project;
			})
		);
		setTargetProject((prev) => ({ ...prev, tasks: (prev.tasks || []).filter((_, i) => i !== taskIndex) }));
	}

	return (
		<div className="flex gap-6">
			<aside className="mt-10 bg-black rounded-xl p-10 w-1/4 h-[calc(100vh-1rem)]">
				<h2 className="uppercase text-gray-100 text-3xl font-semibold mt-11 mb-11">
					Your Projects
				</h2>
				<button
					onClick={handleAddProject}
					className="text-2xl font-semibold bg-gray-700 hover:bg-gray-800 text-gray-100 py-4 px-6 rounded-lg"
				>
					+ Add Project
				</button>
				<div className="mt-6 text-lg text-gray-300">
					{myProjects.length} project(s)
				</div>
				{myProjects &&
					myProjects.map((project) => (
						<button
							key={project.id}
							onClick={() => showDetails(project.id)}
							className={`w-full text-left mt-3 text-2xl px-3 py-2 camelcase text-white ${
								targetProject && targetProject.id === project.id ? "bg-gray-800 rounded" : ""
							}`}
						>
							{project.title}
						</button>
					))}
			</aside>

			{targetProject ? (
				<ProjectDetails project={targetProject} onClick={handleAddTask} onDelete={handleDeleteProject} onClear={handleDeleteTask} />
			) : isEmpty ? (
				<MainView onClick={handleAddProject} />
			) : (
				<ProjectForm ref={form} onClick={handleSaveProject} />
			)}
		</div>
	);
}
