// STUDENT LIST - Yahan naam change karo
const studentsData = [
  { "roll": 1, "name": "Ali Khan" },
  { "roll": 2, "name": "Sara Ahmed" },
  { "roll": 3, "name": "Ahmed Raza" },
  { "roll": 4, "name": "Fatima Noor" },
  { "roll": 5, "name": "Usman Ali" },
  { "roll": 6, "name": "Ayesha Malik" }
];

let today = new Date().toISOString().split('T')[0];
let students = [];

// Load today's data or use default list
let savedData = localStorage.getItem("attendance_" + today);
if(savedData){
  students = JSON.parse(savedData);
} else {
  students = studentsData.map(s => ({...s, status: ""}));
}

// Run when page loads
document.addEventListener("DOMContentLoaded", loadTable);

function loadTable(){
  let tbody = document.querySelector("#attendanceTable tbody");
  tbody.innerHTML = ""; // clear table first

  students.forEach(student => {
    let row = `
    <tr>
      <td>${student.roll}</td>
      <td>${student.name}</td>
      <td>${today}</td>
      <td>${student.status || "-"}</td>
      <td>
        <button class="btn btn-p" onclick="markAttendance(${student.roll}, 'P')">Present</button>
        <button class="btn btn-a" onclick="markAttendance(${student.roll}, 'A')">Absent</button>
      </td>
    </tr>`;
    tbody.innerHTML += row;
  });

  updateDashboard();
}

function markAttendance(roll, status){
  let student = students.find(s => s.roll === roll);
  if(student) student.status = status;
  localStorage.setItem("attendance_" + today, JSON.stringify(students));
  loadTable();
}

function updateDashboard(){
  let present = students.filter(s => s.status === "P").length;
  let absent = students.filter(s => s.status === "A").length;
  let total = students.length;
  document.getElementById("total").innerText = total;
  document.getElementById("present").innerText = present;
  document.getElementById("absent").innerText = absent;
  let percent = total > 0? ((present / total) * 100).toFixed(1) : 0;
  document.getElementById("percent").innerText = percent + "%";
}

function downloadBackup(){
  let csvContent = "Roll No,Student Name,Date,Status\n";
  students.forEach(student => {
    csvContent += `${student.roll},${student.name},${today},${student.status}\n`;
  });
  let blob = new Blob([csvContent], { type: "text/csv" });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "attendance_backup_" + today + ".csv";
  link.click();
}