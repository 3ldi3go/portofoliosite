export default function ProjectCard({ project, onEdit, onDelete }) {
  return (
    <li>
      <p>
        <strong>{project.title}</strong>
        <br />
        {project.description}
      </p>
      {project.image && <img src={project.image} alt={project.title} />}

      {(onEdit || onDelete) && (
        <div className="project-acties">
          {onEdit && (
            <button type="button" onClick={() => onEdit(project)}>
              Bewerken
            </button>
          )}
          {onDelete && (
            <button type="button" onClick={() => onDelete(project)}>
              Verwijderen
            </button>
          )}
        </div>
      )}
    </li>
  );
}