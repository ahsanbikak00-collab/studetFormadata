let students = JSON.parse(localStorage.getItem("students")) || [];

document.getElementById("addBtn").addEventListener("click", function () {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let marks = document.getElementById("marks").value;

    if (name === "" || age === "" || marks === "") {
        alert("Please fill all fields!");
        return;
    }

    // calculate result
    let result = "";
    if (marks >= 80) result = "Distinction";
    else if (marks >= 60) result = "Pass";
    else if (marks >= 40) result = "Average";
    else result = "Fail";

    let obj = {
        id: Date.now(),
        name,
        age,
        marks,
        result
    };

    students.push(obj);

    saveToLocal();
    displayStudents();

    // clear inputs
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("marks").value = "";
});

// ----------------------
// SAVE DATA TO LOCALSTORAGE
// ----------------------
function saveToLocal() {
    localStorage.setItem("students", JSON.stringify(students));
}

// ----------------------
// SHOW TABLE DATA
// ----------------------
function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((stu) => {

        let badgeClass = "";
        if (stu.result === "Distinction") badgeClass = "distinction";
        else if (stu.result === "Pass") badgeClass = "pass";
        else if (stu.result === "Average") badgeClass = "average";
        else badgeClass = "fail";

        table.innerHTML += `
        <tr>
            <td>${stu.name}</td>
            <td>${stu.age}</td>
            <td>${stu.marks}</td>
            <td><span class="badge ${badgeClass}">${stu.result}</span></td>
            <td>
                <button class="editBtn" onclick="editStudent(${stu.id})">Edit</button>
                <button class="deleteBtn" onclick="deleteStudent(${stu.id})">Delete</button>
            </td>
        </tr>
        `;
    });

    document.getElementById("total").innerText = "Total Students: " + students.length;
}

// ----------------------
// DELETE STUDENT
// ----------------------
function deleteStudent(id) {
    students = students.filter(stu => stu.id !== id);
    saveToLocal();
    displayStudents();
}

// ----------------------
// EDIT STUDENT
// ----------------------
function editStudent(id) {
    let std = students.find(stu => stu.id === id);

    document.getElementById("name").value = std.name;
    document.getElementById("age").value = std.age;
    document.getElementById("marks").value = std.marks;

    deleteStudent(id);
}

displayStudents();
