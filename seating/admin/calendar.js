import { db } from "../firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    query,
    where
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

// ----------------------
// Input Fields
// ----------------------

const holidayTitle = document.getElementById("holidayTitle");
const holidayFrom = document.getElementById("holidayFrom");
const holidayTo = document.getElementById("holidayTo");
const holidayBtn = document.getElementById("holidayBtn");

const examTitle = document.getElementById("examTitle");
const examFrom = document.getElementById("examFrom");
const examTo = document.getElementById("examTo");
const examBtn = document.getElementById("examBtn");

const eventTitle = document.getElementById("eventTitle");
const eventDate = document.getElementById("eventDate");
const eventBtn = document.getElementById("eventBtn");

const calendarList = document.getElementById("calendarList");

// ----------------------
// Holiday
// ----------------------

holidayBtn.addEventListener("click", async () => {

    if (
        holidayTitle.value === "" ||
        holidayFrom.value === "" ||
        holidayTo.value === ""
    ) {

        alert("Fill all Holiday details");
        return;

    }

    const q = query(
        collection(db, "holidays"),
        where("title", "==", holidayTitle.value)
    );

    const snap = await getDocs(q);

    if (!snap.empty) {

        alert("Holiday already exists");
        return;

    }

    await addDoc(collection(db, "holidays"), {

        title: holidayTitle.value,
        from: holidayFrom.value,
        to: holidayTo.value

    });

    holidayTitle.value = "";
    holidayFrom.value = "";
    holidayTo.value = "";

    loadData();

});

// ----------------------
// Exams
// ----------------------

examBtn.addEventListener("click", async () => {

    if (
        examTitle.value === "" ||
        examFrom.value === "" ||
        examTo.value === ""
    ) {

        alert("Fill all Exam details");
        return;

    }

    const q = query(
        collection(db, "exams"),
        where("title", "==", examTitle.value)
    );

    const snap = await getDocs(q);

    if (!snap.empty) {

        alert("Exam already exists");
        return;

    }

    await addDoc(collection(db, "exams"), {

        title: examTitle.value,
        from: examFrom.value,
        to: examTo.value

    });

    examTitle.value = "";
    examFrom.value = "";
    examTo.value = "";

    loadData();

});

// ----------------------
// Events
// ----------------------

eventBtn.addEventListener("click", async () => {

    if (
        eventTitle.value === "" ||
        eventDate.value === ""
    ) {

        alert("Fill all Event details");
        return;

    }

    const q = query(
        collection(db, "events"),
        where("title", "==", eventTitle.value)
    );

    const snap = await getDocs(q);

    if (!snap.empty) {

        alert("Event already exists");
        return;

    }

    await addDoc(collection(db, "events"), {

        title: eventTitle.value,
        date: eventDate.value

    });

    eventTitle.value = "";
    eventDate.value = "";

    loadData();

});

// ----------------------
// Load All Data
// ----------------------

async function loadData() {

    calendarList.innerHTML = "";

    await showCollection("holidays", "Holiday");
    await showCollection("exams", "Exam");
    await showCollection("events", "Event");

}

// ----------------------
// Show Collection
// ----------------------

async function showCollection(name, heading) {

    const snap = await getDocs(collection(db, name));

    if (snap.empty)
        return;

    const title = document.createElement("h3");
    title.innerText = heading;
    calendarList.appendChild(title);

    snap.forEach(docSnap => {

        const data = docSnap.data();

        const div = document.createElement("div");

        div.style.border = "1px solid #ddd";
        div.style.padding = "10px";
        div.style.marginBottom = "10px";
        div.style.borderRadius = "8px";

        let displayDate = "";

if (name === "events") {

    displayDate = data.date;

}
else {

    if (data.date) {

        // New format (single date)
        displayDate = data.date;

    }
    else {

        // Old format (date range)
        displayDate = `${data.from} → ${data.to}`;

    }

}

div.innerHTML = `
    <b>${data.title}</b><br>
    ${displayDate}
    <br><br>
    <button data-id="${docSnap.id}">Delete</button>
`;

        div.querySelector("button").onclick = async () => {

            await deleteDoc(doc(db, name, docSnap.id));

            loadData();

        };

        calendarList.appendChild(div);

    });

}

// ----------------------

loadData();