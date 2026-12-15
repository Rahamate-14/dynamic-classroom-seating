import { db } from "../firebase.js";
console.log("NEW HOLIDAYS.JS LOADED");
import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const holidayName = document.getElementById("holidayName");
const holidayDate = document.getElementById("holidayDate");
const addHolidayBtn = document.getElementById("addHolidayBtn");
const holidayTableBody = document.getElementById("holidayTableBody");

const holidaysRef = collection(db, "holidays");

// ---------------- Load Holidays ----------------

async function loadHolidays() {

    holidayTableBody.innerHTML = "";

    const q = query(
        holidaysRef,
        orderBy("date")
    );

    const snapshot = await getDocs(q);

    snapshot.forEach((holidayDoc) => {

        const holiday = holidayDoc.data();

        holidayTableBody.innerHTML += `

            <tr>

                <td>${holiday.title}</td>

                <td>${holiday.date}</td>

                <td>

                    <button
                        class="primary-btn delete-btn"
                        data-id="${holidayDoc.id}">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

    document.querySelectorAll(".delete-btn").forEach(btn => {

        btn.addEventListener("click", async () => {

            const id = btn.dataset.id;

            await deleteDoc(doc(db, "holidays", id));

            loadHolidays();

        });

    });

}

// ---------------- Add Holiday ----------------

addHolidayBtn.addEventListener("click", async () => {

    const title = holidayName.value.trim();
    const date = holidayDate.value;

    if (title === "" || date === "") {

        alert("Please fill all fields.");

        return;

    }

    await addDoc(holidaysRef, {

        title: title,

        date: date,

        source: "manual"

    });

    holidayName.value = "";
    holidayDate.value = "";

    loadHolidays();

});

// ---------------- Initial Load ----------------

loadHolidays();