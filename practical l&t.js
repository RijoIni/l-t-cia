// 1. Hospital Patient System 
//Write a program that prints a welcome message for the "Hospital Patient System" to the console

const welcomeMessage = "Welcome to the Hospital Patient System. Please check in with the front desk.";
console.log(welcomeMessage);

// 2.Hospital Patient System — Declare and Update Variables 2 Marks
// Declare variables to store the system name and the total number of patients, then print both
const systemName = "Hospital Patient System";
let totalPatients = 150;

console.log(`System Name: ${systemName}`);
console.log(`Total Patients: ${totalPatients}`);

// 3. Hospital Patient System — Identify Datatypes 2 Marks
// Declare variables of type Number, String, and Boolean related to a patient, and print their datatypes using typeof.
const patientAge = 25;
const patientName = "John";
const isAdmitted = true;

console.log(`Patient Age (${typeof patientAge}): ${patientAge}`);
console.log(`Patient Name (${typeof patientName}): ${patientName}`);
console.log(`Is Admitted (${typeof isAdmitted}): ${isAdmitted}`);

// 4. Hospital Patient System — Perform a Calculation 2 Marks
// Write a program to calculate the age difference between two patients using arithmetic operators, and print the result
let patient1Age = 55;
let patient2Age = 28;

let ageDifference = patient1Age - patient2Age;
console.log("The age difference is: " + ageDifference + " years");

// Task 5: Hospital Patient System
// Write a program to check whether a given patient's `age` meets a specific condition using if-else.


if (patientAge < 0) {
    console.log("Invalid age entered.");
} else if (patientAge <= 12) {
    console.log("Patient category: Pediatric (Child)");
} else if (patientAge <= 64) {
    console.log("Patient category: Adult");
} else {
    console.log("Patient category: Senior Citizen");
}

// Task 6: Hospital Patient System — Iterate Over Records 2 Marks
// Create an array of at least 4 patient objects and use a loop to print each one's details

let patients = [
    { name: "ini",  age: 20, disease: "Fever" },
    { name:"visu",age: 40,disease:"cough" },
    { name:"jude",  age: 16, disease: "Cold" },
    { name: "kavin", age: 25,disease: "Headache" }
];

for (let i = 0; i < patients.length; i++) {
    console.log("Name: " + patients[i].name);
    console.log("Age: " + patients[i].age);
    console.log("Disease: " + patients[i].disease);
    console.log("------------------");
}

// task 7: TaskHospital Patient System — Skip or Stop Early 2 Marks
// Using the array of patients, use break or continue while looping to skip or stop at a specific condition on `age



for (let i = 0; i < patients.length; i++) {
    if (patients[i].age < 18) {
        continue;
    }
    console.log(patients[i].name, patients[i].age);
}

// Task 8: Hospital Patient System — Add & Find 2 Marks
// Use push() to add a new patient to the array.
// Write a loop to find the patient with the highest `ag

patients.push({ name: "ini", age: 20 });


let oldest = patients[0];
for (let i = 1; i < patients.length; i++) {
  if (patients[i].age > oldest.age) {
    oldest = patients[i];
  }
}

// Task 9: Hospital Patient System — Remove & Sort 2 Marks
//  Use pop() or shift() to remove an entry from the array.
//  Use the array's sort() method to sort patients by `age`
let removedPatient=patients.pop();
console.log("Removed Patient:",removedPatient);
patients.sort((a,b)=>a.age-b.age);
console.log("Sorted Patients:");
for(let i=0;i<patients.length; i++){
    console.log(patients[i]);
}



// Task 10: Hospital Patient System — Create and Print an Object 2 Marks
// Create a `patient` object with at least 5 properties and print each property individuall
const patient = {
    id:"2460434P",
    name:"Tara",
    age:38,
    condition:"Recovering from gallbladder removal",
    isAdmitted:true
};

// Print each property individually
console.log("Patient ID:", patient.id);
console.log("Name:", patient.name);
console.log("Age:", patient.age);
console.log("Medical Condition:", patient.condition);
console.log("Admission Status:", patient.isAdmitted);