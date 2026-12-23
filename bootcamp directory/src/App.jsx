import { useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const [students, setStudents] = useState([
    {
      id: "BC001",
      name: "Maya Chen",
      email: "maya@bootcamp.dev",
      course: "React Development",
      avatar: "👩🏻",
      color: "#765d90"
    },
    {
      id: "BC002",
      name: "Daniel Okafor",
      email: "daniel@bootcamp.dev",
      course: "Data Science",
      avatar: "👨🏿",
      color: "#397c75"
    },
    {
      id: "BC003",
      name: "Amara Njeri",
      email: "amara@bootcamp.dev",
      course: "UI/UX Design",
      avatar: "👩🏾",
      color: "#a16e50"
    },
    {
      id: "BC004",
      name: "Leo Park",
      email: "leo@bootcamp.dev",
      course: "Backend Development",
      avatar: "👨🏻",
      color: "#506b98"
    },
    {
      id: "BC005",
      name: "Sara Ali",
      email: "sara@bootcamp.dev",
      course: "React Development",
      avatar: "👩🏽",
      color: "#795d83"
    },
    {
      id: "BC006",
      name: "Noah Mensah",
      email: "noah@bootcamp.dev",
      course: "Python",
      avatar: "👨🏾",
      color: "#927546"
    }
  ]);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.trim().toLowerCase()) ||
    student.course.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    
    <div className="app">
      <Header />
   
      <main className="container">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <StudentList students={filteredStudents} />
      </main>
    </div>
  );
}

export default App;