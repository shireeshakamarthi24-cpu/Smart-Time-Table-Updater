// --- Default Timetables ---
let timetables = {
  CSE: {
    1: [
      ["Mon", "Maths", "Physics", "Chemistry", "English", "Lab", "—"],
      ["Tue", "C", "Physics", "Maths", "Chemistry", "Sports", "—"],
      ["Wed", "Chemistry", "English", "Maths", "C Lab", "—", "—"],
      ["Thu", "Physics", "Maths", "English", "Workshop", "—", "—"],
      ["Fri", "C", "Maths", "Chemistry", "Lab", "—", "—"],
      ["Sat", "English", "C", "Physics", "Sports", "—", "—"]
    ],
    2: [
      ["Mon", "DS", "OOP", "DBMS", "Maths", "DS Lab", "—"],
      ["Tue", "COA", "Maths", "DBMS", "OOP", "Sports", "—"],
      ["Wed", "OOP", "DS", "COA", "DBMS", "Lab", "—"],
      ["Thu", "DBMS", "Maths", "DS", "Workshop", "—", "—"],
      ["Fri", "OOP", "DBMS", "Maths", "DS Lab", "—", "—"],
      ["Sat", "COA", "OOP", "DS", "Maths", "—", "—"]
    ],
    3: [
      ["Mon", "ML", "OS", "ESPS", "QTA", "ML/FSD Lab", "—"],
      ["Tue", "IoT", "SE", "T/OS Lab", "SE", "ML", "—"],
      ["Wed", "ESPS", "ML", "OS", "IoT", "Sports", "—"],
      ["Thu", "SE", "ML", "OS/FSD Lab", "—", "IoT", "OS"],
      ["Fri", "QTA", "SE", "T/ML Lab", "OS", "QTA", "—"],
      ["Sat", "OS", "ESPS", "QTA", "IoT", "ML", "ESPS"]
    ],
    4: [
      ["Mon", "AI", "Cloud", "Elective", "Seminar", "Project", "—"],
      ["Tue", "Elective", "AI", "Project", "Cloud", "—", "—"],
      ["Wed", "Cloud", "AI", "Elective", "Seminar", "—", "—"],
      ["Thu", "Elective", "Project", "Cloud", "AI", "—", "—"],
      ["Fri", "Project", "AI", "Elective", "Cloud", "—", "—"],
      ["Sat", "Seminar", "Project", "Cloud", "AI", "—", "—"]
    ]
  },

  // -------------------- ECE --------------------
  ECE: {
    1: [
      ["Mon", "Maths", "Physics", "Chemistry", "English", "Lab", "—"],
      ["Tue", "C", "Physics", "Maths", "Chemistry", "Sports", "—"],
      ["Wed", "Electronics Basics", "English", "Maths", "C Lab", "—", "—"],
      ["Thu", "Physics", "Maths", "Chemistry", "Workshop", "—", "—"],
      ["Fri", "English", "Maths", "Electronics Basics", "Lab", "—", "—"],
      ["Sat", "Chemistry", "C", "Physics", "Sports", "—", "—"]
    ],
    2: [
      ["Mon", "Signals & Systems", "EDC", "Maths", "Digital Circuits", "Lab", "—"],
      ["Tue", "Maths", "EDC", "Signals", "Digital Circuits", "Sports", "—"],
      ["Wed", "Signals", "Digital", "EDC", "Lab", "—", "—"],
      ["Thu", "Maths", "Signals", "Digital", "Workshop", "—", "—"],
      ["Fri", "EDC", "Maths", "Signals", "Lab", "—", "—"],
      ["Sat", "Digital", "EDC", "Signals", "Maths", "—", "—"]
    ],
    3: [
      ["Mon", "Analog Comm", "Microprocessors", "DSP", "VLSI", "Lab", "—"],
      ["Tue", "Microprocessors", "DSP", "Analog Comm", "VLSI", "—", "—"],
      ["Wed", "DSP", "VLSI", "Analog Comm", "Lab", "—", "—"],
      ["Thu", "Analog Comm", "DSP", "Microprocessors", "Seminar", "—", "—"],
      ["Fri", "VLSI", "Microprocessors", "DSP", "Lab", "—", "—"],
      ["Sat", "Analog Comm", "VLSI", "DSP", "—", "—", "—"]
    ],
    4: [
      ["Mon", "Wireless Comm", "Embedded Systems", "Elective", "Project", "—", "—"],
      ["Tue", "Elective", "Embedded Systems", "Wireless Comm", "Seminar", "—", "—"],
      ["Wed", "Wireless Comm", "Elective", "Embedded Systems", "Lab", "—", "—"],
      ["Thu", "Embedded Systems", "Project", "Elective", "Wireless Comm", "—", "—"],
      ["Fri", "Elective", "Wireless Comm", "Embedded", "Seminar", "—", "—"],
      ["Sat", "Project", "Wireless Comm", "Embedded", "Elective", "—", "—"]
    ]
  },

  // -------------------- EEE --------------------
  EEE: {
    1: [
      ["Mon", "Maths", "Physics", "Chemistry", "English", "Workshop", "—"],
      ["Tue", "Electrical Basics", "Maths", "Chemistry", "Physics", "Sports", "—"],
      ["Wed", "C", "English", "Maths", "Lab", "—", "—"],
      ["Thu", "Physics", "Chemistry", "Maths", "Lab", "—", "—"],
      ["Fri", "Electrical Basics", "Physics", "Maths", "Workshop", "—", "—"],
      ["Sat", "English", "Maths", "C", "Sports", "—", "—"]
    ],
    2: [
      ["Mon", "Electrical Circuits", "EMF", "Maths", "Machines I", "Lab", "—"],
      ["Tue", "Maths", "Electrical Circuits", "Machines I", "Sports", "—", "—"],
      ["Wed", "EMF", "Electrical Circuits", "Machines I", "Lab", "—", "—"],
      ["Thu", "Maths", "Electrical Circuits", "Workshop", "—", "—", "—"],
      ["Fri", "Machines I", "Electrical Circuits", "Maths", "Lab", "—", "—"],
      ["Sat", "EMF", "Machines I", "Maths", "—", "—", "—"]
    ],
    3: [
      ["Mon", "Machines II", "Power Systems", "Control Systems", "Power Electronics", "Lab", "—"],
      ["Tue", "Control Systems", "Machines II", "Power Electronics", "—", "—", "—"],
      ["Wed", "Machines II", "Power Systems", "Control Systems", "Lab", "—", "—"],
      ["Thu", "Power Electronics", "Machines II", "Power Systems", "Seminar", "—", "—"],
      ["Fri", "Machines II", "Control Systems", "Power Systems", "Lab", "—", "—"],
      ["Sat", "Power Electronics", "Machines II", "Control Systems", "—", "—", "—"]
    ],
    4: [
      ["Mon", "Smart Grid", "Renewable Energy", "Elective", "Seminar", "Project", "—"],
      ["Tue", "Elective", "Renewable Energy", "Smart Grid", "Project", "—", "—"],
      ["Wed", "Smart Grid", "Elective", "Renewable Energy", "Seminar", "—", "—"],
      ["Thu", "Renewable Energy", "Project", "Elective", "Smart Grid", "—", "—"],
      ["Fri", "Elective", "Smart Grid", "Renewable Energy", "Seminar", "—", "—"],
      ["Sat", "Project", "Elective", "Smart Grid", "Renewable Energy", "—", "—"]
    ]
  },

  // -------------------- MEC --------------------
  MEC: {
    1: [
      ["Mon", "Maths", "Physics", "Chemistry", "English", "Workshop", "—"],
      ["Tue", "Engineering Graphics", "Maths", "Physics", "Chemistry", "Sports", "—"],
      ["Wed", "Mechanics", "English", "Maths", "Lab", "—", "—"],
      ["Thu", "Physics", "Chemistry", "Maths", "Lab", "—", "—"],
      ["Fri", "Mechanics", "Engineering Graphics", "Maths", "Workshop", "—", "—"],
      ["Sat", "English", "Maths", "Physics", "Sports", "—", "—"]
    ],
    2: [
      ["Mon", "Thermodynamics", "SOM", "Maths", "FM", "Lab", "—"],
      ["Tue", "Maths", "FM", "Thermodynamics", "Workshop", "Sports", "—"],
      ["Wed", "SOM", "Thermodynamics", "FM", "Lab", "—", "—"],
      ["Thu", "Maths", "SOM", "Thermodynamics", "Lab", "—", "—"],
      ["Fri", "FM", "SOM", "Thermodynamics", "Workshop", "—", "—"],
      ["Sat", "Thermodynamics", "Maths", "FM", "—", "—", "—"]
    ],
    3: [
      ["Mon", "Dynamics", "TOM", "Heat Transfer", "Design", "Lab", "—"],
      ["Tue", "Heat Transfer", "Design", "Dynamics", "—", "—", "—"],
      ["Wed", "TOM", "Heat Transfer", "Dynamics", "Lab", "—", "—"],
      ["Thu", "Design", "TOM", "Dynamics", "Seminar", "—", "—"],
      ["Fri", "Heat Transfer", "Dynamics", "Design", "Lab", "—", "—"],
      ["Sat", "Dynamics", "TOM", "Heat Transfer", "—", "—", "—"]
    ],
    4: [
      ["Mon", "Robotics", "Automobile", "Elective", "Seminar", "Project", "—"],
      ["Tue", "Elective", "Robotics", "Automobile", "Project", "—", "—"],
      ["Wed", "Automobile", "Elective", "Robotics", "Seminar", "—", "—"],
      ["Thu", "Robotics", "Project", "Elective", "Automobile", "—", "—"],
      ["Fri", "Elective", "Automobile", "Robotics", "Seminar", "—", "—"],
      ["Sat", "Project", "Elective", "Robotics", "Automobile", "—", "—"]
    ]
  },

  // -------------------- CIVIL --------------------
  CIVIL: {
    1: [
      ["Mon", "Maths", "Physics", "Chemistry", "English", "Workshop", "—"],
      ["Tue", "Engineering Graphics", "Maths", "Physics", "Chemistry", "Sports", "—"],
      ["Wed", "Mechanics", "English", "Maths", "Lab", "—", "—"],
      ["Thu", "Physics", "Chemistry", "Maths", "Lab", "—", "—"],
      ["Fri", "Mechanics", "Engineering Graphics", "Maths", "Workshop", "—", "—"],
      ["Sat", "English", "Maths", "Physics", "Sports", "—", "—"]
    ],
    2: [
      ["Mon", "SOM", "Surveying", "Maths", "FM", "Lab", "—"],
      ["Tue", "Surveying", "SOM", "FM", "Maths", "Sports", "—"],
      ["Wed", "FM", "Surveying", "SOM", "Lab", "—", "—"],
      ["Thu", "Maths", "Surveying", "FM", "Workshop", "—", "—"],
      ["Fri", "SOM", "FM", "Surveying", "Lab", "—", "—"],
      ["Sat", "Surveying", "FM", "SOM", "Maths", "—", "—"]
    ],
    3: [
      ["Mon", "Structural Engg", "Geotech Engg", "Transportation", "Design", "Lab", "—"],
      ["Tue", "Geotech", "Structural", "Transportation", "—", "—", "—"],
      ["Wed", "Transportation", "Design", "Structural", "Lab", "—", "—"],
      ["Thu", "Geotech", "Transportation", "Design", "Seminar", "—", "—"],
      ["Fri", "Structural", "Transportation", "Geotech", "Lab", "—", "—"],
      ["Sat", "Design", "Geotech", "Structural", "—", "—", "—"]
    ],
    4: [
      ["Mon", "Advanced Structures", "Construction Mgmt", "Elective", "Seminar", "Project", "—"],
      ["Tue", "Elective", "Construction Mgmt", "Advanced Structures", "Project", "—", "—"],
      ["Wed", "Construction Mgmt", "Elective", "Advanced Structures", "Seminar", "—", "—"],
      ["Thu", "Advanced Structures", "Project", "Elective", "Construction Mgmt", "—", "—"],
      ["Fri", "Elective", "Advanced Structures", "Construction Mgmt", "Seminar", "—", "—"],
      ["Sat", "Project", "Elective", "Construction Mgmt", "Advanced Structures", "—", "—"]
    ]
  }
};

  ECE: { /* Similar structured timetable */ };
  EEE: { /* Similar structured timetable */ };
  MEC: { /* Similar structured timetable */ };
  CIVIL: { /* Similar structured timetable */ };


// --- Utility Functions ---
function getTimetable(dept, year) {
  let key = `${dept}_${year}`;
  let saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : timetables[dept][year];
}

function saveTimetable(dept, year, data) {
  let key = `${dept}_${year}`;
  localStorage.setItem(key, JSON.stringify(data));
}

function renderTable(data) {
  let table = "<table><tr><th>Day</th><th>Period 1</th><th>Period 2</th><th>Period 3</th><th>Period 4</th><th>Period 5</th><th>Period 6</th></tr>";
  data.forEach(row => {
    table += "<tr>";
    row.forEach(cell => table += `<td>${cell}</td>`);
    table += "</tr>";
  });
  table += "</table>";
  return table;
}

function showTimetable() {
  const dept = document.getElementById("departmentSelect").value;
  const year = document.getElementById("yearSelect").value;
  const display = document.getElementById("timetableDisplay");
  if (dept && year) {
    let data = getTimetable(dept, year);
    display.innerHTML = `<h3>${dept} - Year ${year}</h3>${renderTable(data)}`;
  } else {
    display.innerHTML = `<p>Please select both department and year.</p>`;
  }
}

function updateSubject() {
  const dept = document.getElementById("departmentSelect").value;
  const year = document.getElementById("yearSelect").value;
  const dayIndex = parseInt(document.getElementById("daySelect").value);
  const periodIndex = parseInt(document.getElementById("periodSelect").value);
  const newSub = document.getElementById("newSubject").value.trim();

  if (dept && year && newSub !== "") {
    let data = getTimetable(dept, year);
    data[dayIndex][periodIndex] = newSub;
    saveTimetable(dept, year, data);
    alert("Subject updated successfully!");
    showTimetable();
  } else {
    alert("Please select dept, year and enter subject!");
  }
}

// --- Login Handling ---
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
      e.preventDefault();
      let user = document.getElementById("username").value;
      let pass = document.getElementById("password").value;
      if (user === "faculty" && pass === "1234") {
        localStorage.setItem("role", "faculty");
        window.location.href = "dashboard.html";
      } else if (user === "student" && pass === "1234") {
        localStorage.setItem("role", "student");
        window.location.href = "dashboard.html";
      } else {
        document.getElementById("errorMsg").innerText = "Invalid credentials!";
      }
    });
  }

  if (document.getElementById("roleTitle")) {
    const role = localStorage.getItem("role");
    document.getElementById("roleTitle").innerText =
      role === "faculty" ? "Welcome Faculty - Modify Timetables" : "Welcome Student - View Timetables";
    if (role === "faculty") {
      document.getElementById("facultyTools").style.display = "block";
    }
  }
});
