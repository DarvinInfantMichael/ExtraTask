

const StudentDashboard = () => {

    const students = [ 
        { id: 1, name: "Ravi", marks: 80 },
        { id: 2, name: "Priya", marks: 95 },
        { id: 3, name: "Arun", marks: 60 } ]; 

    //Topper
    const getTopper=()=>{
        const highest=Math.max(...students.map((student)=>student.marks))
        return students.find((student)=>student.marks===highest);
    };

    //Average Process
    const getAverage=()=>{
        const total=students.reduce((sum,student)=>sum+student.marks,0)
        return total/students.length;
    }

    //Passed Process
    const getPassedStudents=()=>{
        return students.filter((stu)=>stu.marks>=50);
    }


    const topper=getTopper();
    const average=getAverage();
    const passed =getPassedStudents();
  return (
    <div className="bg-amber-200 border-2 mx-5 rounded-2xl flex justify-center items-center flex-col">
        <h1 className="text-2xl font-bold text-blue-500 mt-3">Student DashBoard</h1>

        <h2 className="text-2xl font-extrabold text-red-600 mt-3">Academic Topper</h2>

        <h3 className="bg-amber-100 p-3 mt-3 rounded-2xl text-2xl font-bold">
        {topper.name}-{topper.marks}</h3>

        <h2 className="text-2xl font-extrabold text-red-600 mt-3">Average Marks:</h2>
        <h3 className="bg-amber-100 p-3 mt-3 rounded-2xl text-2xl font-bold">{average}</h3>

        <h2 className="text-2xl font-extrabold text-red-600 mt-3">Students Passed :</h2>
        
        <ul className="bg-amber-100 p-3 mt-3 rounded-2xl text-2xl font-bold">
            {passed.map((students)=>(

                <li key={students.id}>
                    {students.name}-{students.marks};
                </li>
            ))}
        </ul>

        
    </div>
  )
}

export default StudentDashboard;