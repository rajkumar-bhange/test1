let student={
    fullname:"rajkumar",
    age:25,
    native:"bengaluru"
}
student["age"]=student["age"]+1
console.log(student.age)
student["natuve"]= student["native"];
console.log(student.native)
console.log(Object.keys(student))
console.log(Object.values(student))
console.log(Object.entries(student))