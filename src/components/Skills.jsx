const groups = [
  {
    label: 'Frontend & 3D',
    skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'CSS', 'Tailwind CSS', 'Three.js', 'React Three Fiber', 'Figma'],
  },
  {
    label: 'Backend & data',
    skills: ['Python', 'Go', 'Node.js', 'PHP', 'Laravel', 'GraphQL', 'PostgreSQL', 'SQLite', 'Supabase'],
  },
  {
    label: 'Odoo & deployment',
    skills: ['Odoo', 'Owl', 'Odoo module development', 'API integrations', 'Docker', 'Cloud servers'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="shell section skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="section-heading">
        <h2 id="skills-title"><span className="section-number" aria-hidden="true">04</span>Technical skills<span>.</span></h2>
      </div>
      <div className="skill-groups">
        {groups.map(({ label, skills }) => (
          <div className="skill-group" key={label}>
            <h3>{label}</h3>
            <ul className="skill-list">
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
