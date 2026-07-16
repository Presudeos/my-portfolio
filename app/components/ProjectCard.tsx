interface ProjectProps {
    title: string;
    description: string;
    tags: string[];
}

export default function ProjectCard ({title, description, tags}: ProjectProps) {
    return (
        <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-gray-600 mb-4">{description}</p>
            <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                    <span key={tag} className="bg-gray-100 text-sm px-3 py-1 rounded-full">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    )
}