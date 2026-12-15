import { CSEA, CSEB, CSEC } from "../js/studentData.js";
import { getTodaySeating } from "../js/seatingService.js";
import { db } from "../firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const lateralMap = {

    "25B05A0501":"LE-01",
    "25B05A0502":"LE-02",
    "25B05A0503":"LE-03",
    "25B05A0504":"LE-04",
    "25B05A0505":"LE-05",
    "25B05A0506":"LE-06",
    "25B05A0507":"LE-07",

    "25B05A0508":"LE-08",
    "25B05A0509":"LE-09",
    "25B05A0510":"LE-10",
    "25B05A0511":"LE-11",
    "25B05A0512":"LE-12",
    "25B05A0513":"LE-13",
    "25B05A0514":"LE-14",
    "25B05A0515":"LE-15",

    "25B05A0516":"LE-16",
    "25B05A0517":"LE-17",
    "25B05A0518":"LE-18",
    "25B05A0519":"LE-19",
    "25B05A0520":"LE-20",
    "25B05A0521":"LE-21"

};

const regInput = document.getElementById("regNo");
const searchBtn = document.getElementById("searchBtn");

const studentName = document.getElementById("studentName");
const studentReg = document.getElementById("studentReg");
const studentSection = document.getElementById("studentSection");
const benchNo = document.getElementById("benchNo");
const seatNo = document.getElementById("seatNo");
const currentDate = document.getElementById("currentDate");

const classroomGrid = document.getElementById("classroomGrid");

currentDate.textContent = new Date().toLocaleDateString("en-IN");

searchBtn.addEventListener("click", searchStudent);

regInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        searchStudent();

    }

});

// ---------------------------
// Student Display Format
// ---------------------------

function formatStudent(reg) {

    if (lateralMap[reg]) {

        return lateralMap[reg];

    }

    return reg.slice(-3);

}

// ---------------------------
// Check Holiday
// ---------------------------

async function isHoliday() {

    const today = new Date().toISOString().split("T")[0];

    const snapshot = await getDocs(collection(db, "holidays"));

    for (const holiday of snapshot.docs) {

        const data = holiday.data();

        // Single-day holiday
        if (data.date && data.date === today) {

            return data.title;

        }

        // Holiday range
        if (
            data.from &&
            data.to &&
            today >= data.from &&
            today <= data.to
        ) {

            return data.title;

        }

    }

    return null;

}

// ---------------------------
// Check Exam
// ---------------------------

async function isExam() {

    const today = new Date().toISOString().split("T")[0];

    const snapshot = await getDocs(collection(db, "exams"));

    for (const exam of snapshot.docs) {

        const data = exam.data();

        // Single-day exam
        if (data.date && data.date === today) {

            return data.title;

        }

        // Date-range exam (optional support)
        if (
            data.from &&
            data.to &&
            today >= data.from &&
            today <= data.to
        ) {

            return data.title;

        }

    }

    return null;

}

// ---------------------------
// Clear Seating
// ---------------------------

function clearSeatDetails() {

    classroomGrid.innerHTML = "";

    benchNo.textContent = "--";
    seatNo.textContent = "--";

    document.getElementById("mate1").textContent = "--";
    document.getElementById("mate2").textContent = "--";

    const mate3 = document.getElementById("mate3");

    if (mate3) {

        mate3.textContent = "--";

    }

}

// ---------------------------
// Search Student
// ---------------------------

async function searchStudent() {

    const reg = regInput.value.trim().toUpperCase();

    let section = "";
    let students = [];

    if (CSEA.includes(reg)) {

        section = "CSEA";
        students = [...CSEA];

    }

    else if (CSEB.includes(reg)) {

        section = "CSEB";
        students = [...CSEB];

    }

    else if (CSEC.includes(reg)) {

        section = "CSEC";
        students = [...CSEC];

    }

    else {

        alert("Invalid Registration Number");
        return;

    }

    studentName.textContent = "Student";
    studentReg.textContent = reg;
    studentSection.textContent = section;

    const holiday = await isHoliday();

    if (holiday) {

        alert(
            "Today is a Holiday\n\n" +
            holiday +
            "\n\nSeating Arrangement is not generated."
        );

        clearSeatDetails();
        return;

    }

    const exam = await isExam();

    if (exam) {

        alert(
            "Examination is in Progress\n\n" +
            exam +
            "\n\nSeating Arrangement is not generated."
        );

        clearSeatDetails();
        return;

    }

    try {

        const benches = await getTodaySeating(section);

        createClassroom(benches, reg);

    }

    catch (err) {

    console.error(err);

    if (err.message.startsWith("Holiday")) {

        alert(err.message);

    }

    else if (err.message.startsWith("Exam")) {

        alert(err.message);

    }

    else {

        alert("Unable to load today's seating.");

    }

}

}

// ---------------------------
// Classroom View
// ---------------------------

function createClassroom(benches, myReg) {

    classroomGrid.innerHTML = "";

    benches.forEach((benchObj) => {

        const benchStudents = benchObj.students;

        const benchDiv = document.createElement("div");
        benchDiv.className = "bench";

        // Bench Title

        const title = document.createElement("div");
        title.className = "bench-title";
        title.textContent = "Bench " + benchObj.bench;

        benchDiv.appendChild(title);

        // Horizontal Seats Container

        const seatsContainer = document.createElement("div");
        seatsContainer.className = "bench-seats";

        benchStudents.forEach((reg, seatIndex) => {

            const seatDiv = document.createElement("div");
            seatDiv.className = "seat";

            seatDiv.textContent = formatStudent(reg);

            if (reg === myReg) {

                seatDiv.classList.add("highlight");

                benchNo.textContent = benchObj.bench;
                seatNo.textContent = seatIndex + 1;

                const mates = benchStudents.filter(student => student !== myReg);

                document.getElementById("mate1").textContent =
                    mates[0] ? formatStudent(mates[0]) : "--";

                document.getElementById("mate2").textContent =
                    mates[1] ? formatStudent(mates[1]) : "--";

                const mate3 = document.getElementById("mate3");

                if (mate3) {

                    mate3.textContent = "--";

                }

            }

            seatsContainer.appendChild(seatDiv);

        });

        benchDiv.appendChild(seatsContainer);

        classroomGrid.appendChild(benchDiv);

    });

}