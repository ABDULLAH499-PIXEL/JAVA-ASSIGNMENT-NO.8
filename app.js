// Create an array of student objects.

//Part A


// { name: "Ali", marks: 80 },

// { name: "Sara", marks: 92 },

// { name: "Ahmed", marks: 65 },

// { name: "Zain", marks: 50 }







// let students = [
//     { name: "Ali", marks: 80 },
//     { name: "Sara", marks: 92 },
//     { name: "Ahmed", marks: 65 },
//     { name: "Zain", marks: 50 }
// ];

// let studentNames = students.map((student) => {

//     return student.name;

// });

// console.log(studentNames)







//part b

// Use forEach() to print the following format:

// Ali scored 80 marks.

// Sara scored 92 marks.

// Ahmed scored 65 marks.

// Zain scored 50 marks.






let students = [
    { name: "Ali", marks: 80 },
    { name: "Sara", marks: 92 },
    { name: "Ahmed", marks: 65 },
    { name: "Zain", marks: 50 }
];

students.forEach((student) => {
    console.log(student.name + " scored " + student.marks + " marks.");
});






























