// Vervangt src/components/ProjectCard.jsx
export default function ProjectCard({ project, onEdit, onDelete }) {
  return (
    <li>
      <div className="project-inhoud">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        {(onEdit || onDelete) && (
          <div className="project-acties">
            {onEdit && (
              <button type="button" className="actie-bewerk" onClick={() => onEdit(project)}>
                Bewerken
              </button>
            )}
            {onDelete && (
              <button type="button" className="actie-verwijder" onClick={() => onDelete(project)}>
                Verwijderen
              </button>
            )}
          </div>
        )}
      </div>

      {project.image && <img src={project.image} alt={project.title} />}
    </li>
  );
}