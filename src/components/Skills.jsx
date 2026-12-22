import SkillCart from './SkillCart'

const groups = [
  {
    label: 'Design & frontend',
    skills: [
      ['Figma', 'figa.jpg'], ['CSS', 'css.jpg'], ['JavaScript', 'js.jpg'],
      ['React', 'react.jpg'], ['Tailwind CSS', 'tailwind.jpg'], ['Three.js', '3js.jpg'],
    ],
  },
  {
    label: 'Backend & data',
    skills: [
      ['Python', 'python.jpg'], ['Node.js', 'njs.jpg'], ['Laravel', 'laravel.jpg'],
      ['GraphQL', 'graphql.jpg'], ['PostgreSQL', 'postgresql.jpg'], ['Supabase', 'supabase.jpg'],
    ],
  },
  {
    label: 'Platforms & infrastructure',
    skills: [
      ['Odoo', 'odoo.jpg'], ['Owl', 'owl.jpg'], ['Docker', 'docker.jpg'],
      ['Cloud servers', 'cloudServer.jpg'],
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="shell section skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="section-heading">
        <h2 id="skills-title">My toolkit</h2>
      </div>
      <div className="skill-groups">
        {groups.map(({ label, skills }) => (
          <div className="skill-group" key={label}>
            <h3>{label}</h3>
            <ul className="skill-list">
              {skills.map(([name, image]) => <SkillCart key={name} name={name} image={image} />)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
