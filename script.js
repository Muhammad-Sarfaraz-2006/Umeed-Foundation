
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});


// Student Data


const students = [
    {
        id: 1,
        name: "Ali Ahmed",
        education: "University Student",
        area: "Malir, Karachi",
        need: "University Fee Support",
        description: "I need financial support to continue my university education."
    },
    {
        id: 2,
        name: "Ahmed Khan",
        education: "College Student",
        area: "Korangi, Karachi",
        need: "Books and Stationery",
        description: "I need books and stationery for my college studies."
    },
    {
        id: 3,
        name: "Usman Ali",
        education: "School Student",
        area: "Gulshan, Karachi",
        need: "School Fee Support",
        description: "I need financial support to continue my school education."
    }
];



// Get HTML Elements

const studentContainer = document.getElementById("studentContainer");
const searchInput = document.getElementById("searchInput");
const educationFilter = document.getElementById("educationFilter");

// Function to Display Students


// Display Students Function

function displayStudents(studentList) {

    studentContainer.innerHTML = "";

    if (studentList.length === 0) {

        studentContainer.innerHTML =
            '<p class="no-results">No students found!</p>';

        return;
    }

    studentList.forEach(function(student) {

        const card = document.createElement("div");

        card.classList.add("student-card");

        const label = document.createElement("span");
        label.classList.add("student-type");
        label.textContent = "Demo Request";

        const heading = document.createElement("h3");
        heading.textContent = student.name;

        const education = document.createElement("p");
        education.textContent = "Education: " + student.education;

        const area = document.createElement("p");
        area.textContent = "Area: " + student.area;

        const need = document.createElement("p");
        need.textContent = "Need: " + student.need;

        const button = document.createElement("button");
        button.textContent = "View Details";

        // Student ID button mein save karna
        button.dataset.id = student.id;

        card.appendChild(label);
        card.appendChild(heading);
        card.appendChild(education);
        card.appendChild(area);
        card.appendChild(need);
        card.appendChild(button);

        studentContainer.appendChild(card);

    });

}


// Get Modal Elements

const studentModal = document.getElementById("studentModal");

const closeModal = document.getElementById("closeModal");


// View Details Button Click

studentContainer.addEventListener("click", function(event) {

    if (event.target.tagName === "BUTTON") {

        const studentId = Number(event.target.dataset.id);

        // Find Student
        const selectedStudent = students.find(function(student) {
            return student.id === studentId;
        });

        if (!selectedStudent) return;

        // Show Student Details

        document.getElementById("modalName").textContent =
            selectedStudent.name;

        document.getElementById("modalEducation").textContent =
            "Education: " + selectedStudent.education;

        document.getElementById("modalArea").textContent =
            "Area: " + selectedStudent.area;

        document.getElementById("modalNeed").textContent =
            "Need: " + selectedStudent.need;

        document.getElementById("modalDescription").textContent =
            selectedStudent.description;

        // Open Modal
        studentModal.hidden = false;

    }

});


// Close Modal Button

closeModal.addEventListener("click", function() {

    studentModal.hidden = true;

});


// Close Modal by Clicking Outside

studentModal.addEventListener("click", function(event) {

    if (event.target === studentModal) {
        studentModal.hidden = true;
    }

});


// Close Modal with Escape Key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        studentModal.hidden = true;
    }

});




// Search and Filter Function

function applyFilters() {

    const searchValue = searchInput.value.toLowerCase();

    const selectedEducation = educationFilter.value;

    const filteredStudents = students.filter(function(student) {

        // Search Condition
        const matchesSearch =
            student.name.toLowerCase().includes(searchValue) ||
            student.education.toLowerCase().includes(searchValue) ||
            student.area.toLowerCase().includes(searchValue);

        // Education Filter Condition
        const matchesEducation =
            selectedEducation === "all" ||
            student.education === selectedEducation;

        // Both Conditions
        return matchesSearch && matchesEducation;

    });

    displayStudents(filteredStudents);

}


// Search Event
searchInput.addEventListener("input", applyFilters);


// Filter Event
educationFilter.addEventListener("change", applyFilters);


// Initial Display
displayStudents(students);


// Get Application Form

const applicationForm = document.getElementById("applicationForm");

const formMessage = document.getElementById("formMessage");


// // Form Submit Event


// const applicationForm = document.getElementById("applicationForm");
// const formMessage = document.getElementById("formMessage");

// Form Submit Event
applicationForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const education = document.getElementById("studentEducation").value;
    const area = document.getElementById("studentArea").value.trim();
    const need = document.getElementById("studentNeed").value;
    const description = document.getElementById("studentDescription").value.trim();

    // Check Empty Values
    if (!name || !education || !area || !need || !description) {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "red";
        return;
    }

    // Create Application Object
    const application = {
        name: name,
        education: education,
        area: area,
        need: need,
        description: description,
        createdAt: new Date()
    };

    // Save Application in Firebase
    try {

        const docRef = await addDoc(
            collection(db, "applications"),
            application
        );

        console.log("Application saved! ID:", docRef.id);

        formMessage.textContent = "Test application saved successfully!";
        formMessage.style.color = "green";

        applicationForm.reset();

    } catch (error) {

        console.error("Firebase Error:", error);

        formMessage.textContent = "Application could not be saved.";
        formMessage.style.color = "red";

    }

});


// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs,
    addDoc,
    connectFirestoreEmulator
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDNw-xAg_YGqDdjegEnSxok_1cwPqCrtsc",
  authDomain: "umeed-foundation-b28b0.firebaseapp.com",
  projectId: "umeed-foundation-b28b0",
  storageBucket: "umeed-foundation-b28b0.firebasestorage.app",
  messagingSenderId: "356178512788",
  appId: "1:356178512788:web:eb71b591bd03147f425d81"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Connect Firestore
const db = getFirestore(app);

// Connect Local Firestore Emulator
connectFirestoreEmulator(db, "127.0.0.1", 8080);

// Get Applications from Firestore
async function getApplications() {

    try {
            console.log("getApplications function started!");
        const querySnapshot = await getDocs(
            collection(db, "applications")
        );

        querySnapshot.forEach((doc) => {

            console.log(doc.id, doc.data());

        });

    } catch (error) {

        console.error("Error fetching applications:", error);

    }

}

getApplications();



console.log("Firebase Connected Successfully!");

