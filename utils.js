const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" }
];
//fun 1//
const calculateGrade=(score)=>{
    if (score>=90){
        return "A";
    }
    else if (score>=80){
        return "B";
    }
    else if(score>=70){
         return "C";
    }
    else{
        return "F"
    }
}
//fun 2//
const filterStudent=(students,minscore)=>{
    return students.filter(m=>m.score >= minscore)
}

//fun 3//
const averageScore=(students)=>{
    const scores=students.map(s=> s.score)
    const total= scores.reduce((sum, n) => sum + n, 0)
    
    return Number((total/students.length).toFixed(2))

}
//fun 4//
const searchByName=(students, query)=>{
    const student = students.find(student =>
  student.name.toLowerCase().includes(query.toLowerCase())
);

return (student); 
}
//fun 5//
const getSummary=(students)=>{
    const scores = students.map(student => student.score);
    const average= averageScore(students)
    const passed = students.filter(student => student.score >= 70).length;
    const passRate = (passed / students.length) * 100;
    return {total:students.length,Average:average,highest:Math.max(...scores),lowest:Math.min(...scores),passedrate:passRate}
}
console.log(calculateGrade(85))
console.log(filterStudent(students,80))
console.log(averageScore(students))
console.log(searchByName(students,"sam"))
console.log(getSummary(students))