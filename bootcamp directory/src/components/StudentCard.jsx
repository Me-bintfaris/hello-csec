function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className="card-top">
        <div
          className="avatar"
          style={{ backgroundColor: student.color }}
        >
          {student.avatar}
        </div>

        <div className="student-info">
          <h3>{student.name}</h3>

          <span className="course">
            {student.course}
          </span>
        </div>
      </div>

      <div className="card-details">
        <p className="email">{student.email}</p>
        <p className="student-id">ID · {student.id}</p>
      </div>
    </article>
  );
}

export default StudentCard;