import { CSEA, CSEB, CSEC } from "../js/studentData.js";
import { generateSeating } from "../js/seatingGenerator.js";
import { db } from "../firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const classroom = document.getElementById("classroom");
const sectionSelect = document.getElementById("sectionSelect");

// ---------------- Student Display ----------------

function formatStudent(reg){

    if(reg.startsWith("25B05A05")){
        return "LE-" + reg.slice(-2);
    }

    return reg.slice(-3);

}

// ---------------- Holiday Check ----------------

async function isHoliday(){

    const today = new Date().toISOString().split("T")[0];

    const snapshot = await getDocs(collection(db, "holidays"));

    for(const holiday of snapshot.docs){

        const data = holiday.data();

        if(data.date && data.date === today){
            return data.title;
        }

        if(
            data.from &&
            data.to &&
            today >= data.from &&
            today <= data.to
        ){
            return data.title;
        }

    }

    return null;

}

// ---------------- Exam Check ----------------

async function isExam(){

    const today = new Date().toISOString().split("T")[0];

    const snapshot = await getDocs(collection(db, "exams"));

    for(const exam of snapshot.docs){

        const data = exam.data();

        if(data.date && data.date === today){
            return data.title;
        }

        if(
            data.from &&
            data.to &&
            today >= data.from &&
            today <= data.to
        ){
            return data.title;
        }

    }

    return null;

}

// ---------------- Display Seating ----------------

async function displaySeating(students){

    classroom.innerHTML = "";

    const holiday = await isHoliday();

    if(holiday){

        classroom.innerHTML = `
            <div class="bench">
                <div class="bench-title">Holiday</div>
                <div style="padding:15px;text-align:center;">
                    <b>${holiday}</b><br><br>
                    Today's seating is not generated.
                </div>
            </div>
        `;

        return;

    }

    const exam = await isExam();

    if(exam){

        classroom.innerHTML = `
            <div class="bench">
                <div class="bench-title">Examination</div>
                <div style="padding:15px;text-align:center;">
                    <b>${exam}</b><br><br>
                    Today's seating is not generated.
                </div>
            </div>
        `;

        return;

    }

    const seating = generateSeating(students);

    seating.forEach((bench)=>{

        const card=document.createElement("div");

        card.className="bench";

        const s=bench.students;

        card.innerHTML=`

            <div class="bench-title">
                Bench ${bench.bench}
            </div>

            <div class="bench-seats">

                <div class="seat">${s[0] ? formatStudent(s[0]) : "--"}</div>

                <div class="seat">${s[1] ? formatStudent(s[1]) : "--"}</div>

                <div class="seat">${s[2] ? formatStudent(s[2]) : "--"}</div>

            </div>

        `;

        classroom.appendChild(card);

    });

}

// ---------------- Initial Load ----------------

displaySeating(CSEA);

// ---------------- Section Change ----------------

sectionSelect.addEventListener("change",()=>{

    switch(sectionSelect.value){

        case "CSEA":
            displaySeating(CSEA);
            break;

        case "CSEB":
            displaySeating(CSEB);
            break;

        default:
            displaySeating(CSEC);

    }

});