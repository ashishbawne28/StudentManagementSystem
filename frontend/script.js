const API = "http://localhost:8080/students";

// Load all students when page opens
window.onload = loadStudents;

// ---------------- SAVE STUDENT ----------------

async function saveStudent() {

    const student = {

        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value,
        age: parseInt(document.getElementById("age").value)

    };

    const response = await fetch(API, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    });

    if (response.ok) {

        alert("Student Saved Successfully");

        clearForm();

        loadStudents();

    } else {

        alert("Failed to Save Student");

    }

}

// ---------------- LOAD ALL STUDENTS ----------------

async function loadStudents() {

    const response = await fetch(API);

    const students = await response.json();

    let output = "";

    students.forEach(function(student) {

        output += `

        <tr>

            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.email}</td>

            <td>${student.course}</td>

            <td>${student.age}</td>

            <td>

                <button onclick="deleteStudent(${student.id})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

    document.getElementById("studentTable").innerHTML = output;

}

// ---------------- DELETE ----------------

async function deleteStudent(id) {

    await fetch(API + "/" + id, {

        method: "DELETE"

    });

    loadStudents();

}

// ---------------- CLEAR FORM ----------------

function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("course").value = "";
    document.getElementById("age").value = "";

}