let employees = [
{
 name:"Naveen",
 id:101,
 salary:30000
},
{
 name:"John",
 id:102,
 salary:60000
},
{
 name:"Arun",
 id:103,
 salary:45000
}
];
employees.sort((a,b) => a.salary - b.salary );

console.log(`Highest Salary :${employees[employees.length-1].salary}`);
console.log(`Employee Name :${employees[employees.length-1].name}`);
console.log("------------------------------------");


let searchID = 103;

let foundEmployee = employees.find(employees => employees.id === 103);

if (foundEmployee) {
    console.log("Employee Found ");
    
  console.log(`Name : ${foundEmployee.name}`);
  console.log(`Salary : ${foundEmployee.salary}`);
  
} else {
  console.log("Employee not found.");
}
console.log("-------------------------------------");

let bonus = 5000;
salary1=employees.map((c , i ,t) => {
    if(c.salary){
        console.log(c.name , ":" , c.salary+5000);
    }
})

console.log("-------------------------------");

let employees1 = [
{
 name:"Naveen",
 experience:2
},
{
 name:"John",
 experience:7
},
{
 name:"Arun",
 experience:5
}
];
exp= employees1.find((c,i,t)=>{
if(c.experience >= 5){
    console.log(`${c.name} - seniorEmployee`);
 }
 else{
    console.log(`${c.name} - juniorEmployee`);
 }
})

console.log("--------------------------------");

name = employees.forEach((c,i,t)=>{
    console.log(c.name);
    
})
console.log("--------------------------");

idByFactory = employees.forEach((c,i,t)=>{
    console.log(c.id);
})
console.log("-----------------------------");
emp1 = employees.reduce((acc,c,i,t)=>{
    return acc + c.salary
},0)
console.log(emp1);

console.log("---------------------------");

emp2=employees.filter((c,i,t)=>{
    return c.salary > 40000
})
emp2.map((c,i,t)=>{
    console.log(c.name);
    
})
console.log("------------------------------------");

 salary5=employees.forEach((c , i ,t) => {
    if(c.salary){
        console.log(c.name , ":" , c.salary+5000);
    }
})

console.log("-----------------------------");

 report=employees.forEach((c , i ,t) => {
    console.log(`Employee Name : ${c.name}`);
    console.log(`Employee ID : ${c.id}`);
    console.log(`Employee Salary : ${c.salary}`);
    console.log("");
    
 })
 console.log("----------------------------------");
 

let employees5 = [
{
 name:"Naveen",
id:101,
salary:30000
},
{
name:"John",
 d:102,
 salary:60000
},
{
 name:"Arun",
 id:103,
 salary:45000
}
];
console.log("Bonus task");

console.log("Total number of employees :",employees.length );
console.log("---------------------------------");

employees5.sort((a,b) => a.salary - b.salary );

console.log(`Highest Salary :${employees5[employees5.length-1].salary}`);
console.log(`Employee Name :${employees5[employees5.length-1].name}`);
console.log("------------------------------------");

employees5.sort((a,b) => b.salary - a.salary );

console.log(`Highest Salary :${employees5[employees5.length-1].salary}`);
console.log(`Employee Name :${employees5[employees5.length-1].name}`);
console.log("------------------------------------");

console.log("-----------------------------");
emp2 = employees5.reduce((acc,c,i,t)=>{
    return acc + c.salary
},0)
console.log(emp2);
console.log("-------------------------");

employees5.sort((a,b) => a.salary - b.salary );

console.log(`Highest Salary :${employees5[employees5.length-1].salary}`);
console.log("------------------------------------");

employees5.sort((a,b) => b.salary - a.salary );

console.log(`Lowest Salary :${employees5[employees5.length-1].salary}`);
console.log("------------------------------------");

console.log("---------------------------");

emp2=employees5.filter((c,i,t)=>{
    return c.salary > 40000
})
emp2.map((c,i,t)=>{
    console.log(c.name);
    
})
console.log("------------------------------------");

console.log("--------------------------");
let searchID1 = 102;

let foundEmployee1 = employees5.find(employees5 => employees5.id === 103);

if (foundEmployee) {
    console.log("Employee Found ");
    
  console.log(`Name : ${foundEmployee.name}`);
  console.log(`Salary : ${foundEmployee.salary}`);
  
} else {
  console.log("Employee not found.");
}
console.log("-------------------------------------");
let bonus3 = 5000;
salary1=employees.map((c , i ,t) => {
    if(c.salary){
        console.log(c.name , ":" , c.salary+5000);
    }
})

console.log("-----------------------------");

 report=employees.forEach((c , i ,t) => {
    console.log(`Employee Name : ${c.name}`);
    console.log(`Employee ID : ${c.id}`);
    console.log(`Employee Salary : ${c.salary}`);
    console.log("");
    
 })
 console.log("----------------------------------");