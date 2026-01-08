function Skills() {
  const skills = [
    { name: 'HTML', level: 95, category: 'Web Technologies' },
    { name: 'CSS', level: 80, category: 'Web Technologies' },
    { name: 'JavaScript', level: 85, category: 'Programming' },
    { name: 'Python', level: 80, category: 'Programming' },
    { name: 'React', level: 75, category: 'Web Technologies' },
    { name: 'Bootstrap', level: 85, category: 'Web Technologies' },
    { name: 'Firebase', level: 90, category: 'Tools' },
  ];

  return (
    <section id="skills" className="py-5">
      <div className="container">
        <h2 className="display-5 fw-bold text-center mb-5">My Skills</h2>
        <div className="row">
          {skills.map((skill, index) => (
            <div key={index} className="col-md-6 mb-4">
              <div className="d-flex justify-content-between mb-2">
                <span className="fw-semibold">{skill.name}</span>
                <span className="badge bg-primary">{skill.category}</span>
              </div>
              <div className="progress" style={{ height: '25px' }}>
                <div
                  className="progress-bar bg-primary"
                  role="progressbar"
                  style={{ width: `${skill.level}%` }}
                  aria-valuenow={skill.level}
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  {skill.level}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
