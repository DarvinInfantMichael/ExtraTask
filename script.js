// Task 1: Array of Objects - Employee Salary const employees = [ { id: 1, name: "Ravi", salary: 25000 }, { id: 2, name: "Priya", salary: 45000 }, { id: 3, name: "Arun", salary: 55000 } ]; Task Create a function: const getHighSalaryEmployees = () => {} Requirements: Return employees whose salary > 40000 Use filter()

const employees =[
    {id:1,name:"Ravi",salary:25000},
    {id:2,name:"Priya",salary:45000},
    {id:3,name:"Arun",salary:55000}];

const getHighSlaryEmployees=(employees)=>{
    const res=employees.filter((e,i)=>e.salary>40000);
    return res
}
console.log(getHighSlaryEmployees(employees));

// Task 2: Array of Objects - Product Names const products = [ { id: 1, name: "Laptop", price: 50000 }, { id: 2, name: "Mobile", price: 20000 }, { id: 3, name: "Watch", price: 3000 } ]; Task Create a function: const getProductNames = () => {} Requirements: Return only product names Use map()

const products =[
    {id:1,name:"Laptop",price:50000},
    {id:2,name:"Mobile",price:20000},
    {id:3,name:"Watch",price:3000}
];

const getProductNames=()=>{
    return products.map((e)=>e.name);
}

console.log(getProductNames())

// Task 3: Object Values Sum const marks = { html: 80, css: 90, js: 85 }; Task Create a function: const calculateTotalMarks = () => {} Requirements: Get all object values Calculate total Use Object.values() + reduce()

const marks={ html: 80, css: 90, js: 85 };
const calculateTotalMarks = () => {
    return Object.values(marks).reduce((total,marks)=>total+marks,0);
}

console.log(calculateTotalMarks());

// Task 4: Find User const users = [ { id: 1, name: "Ravi" }, { id: 2, name: "Priya" }, { id: 3, name: "Arun" } ]; Task Create a function: const getUserById = (id) => {} Requirements: Find user by id Use find()

const users = [ { id: 1, name: "Ravi" },
    { id: 2, name: "Priya" }, 
    { id: 3, name: "Arun" } ];
const getUserById = (id) => {
    return users.find((user)=>user.id===id);
};
console.log(getUserById(2));

// Task 5: Group Students const students = [ { name: "Ravi", course: "MERN" }, { name: "Priya", course: "Java" }, { name: "Arun", course: "MERN" } ]; Task Create a function: const groupByCourse = () => {} Requirements: Separate MERN students Separate Java students Use filter()

const students = [ { name: "Ravi", course: "MERN" }, 
    { name: "Priya", course: "Java" },
    { name: "Arun", course: "MERN" } ];

 const groupByCourse = () => {
   const mern=students.filter((student)=>student.course==="MERN");
   const java=students.filter((student)=>student.course==="Java");

   return {mern,
   java}
 }

 console.log(groupByCourse());
 