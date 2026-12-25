import StudentCard from "./StudentCard";

function StudentList({ students }) {
  return (
    <section>
      <div className="list-heading">
        <h2>Students</h2>
        <span>{students.length} students</span>
      </div>

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <div className="student-grid">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default StudentList;