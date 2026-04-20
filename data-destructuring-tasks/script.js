const numbers = [10, 20, 30, 40];

const [a, b] = numbers;
console.log(a, b);

const [first, , third] = numbers;
console.log(first, third);

const user = {
    name: "ashrai",
    section: "08",
    course: "BSIT"
};

const { name, section } = user;
console.log(name, section);

const student = {
    info: {
        name: "ashrai",
        section: "08"
    }
};

const {
    info: { name: studentName }
} = student;

console.log(studentName);

const { grade = "No grade" } = student;
console.log(grade);

function displayUser({ name, section }) {
    console.log(name, section);
}

displayUser({
    name: "ashrai",
    section: "08"
}); 