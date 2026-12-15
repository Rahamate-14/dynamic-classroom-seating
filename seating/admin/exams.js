import { db } from "../firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const examName = document.getElementById("examName");
const examDate = document.getElementById("examDate");
const addExamBtn = document.getElementById("addExamBtn");
const examTableBody = document.getElementById("examTableBody");

const examsRef = collection(db, "exams");

// ---------------- Load Exams ----------------

async function loadExams() {

    examTableBody.innerHTML = "";

    const q = query(
        examsRef,
        orderBy("date")
    );

    const snapshot = await getDocs(q);

    snapshot.forEach((examDoc) => {

        const exam = examDoc.data();

        examTableBody.innerHTML += `

            <tr>

                <td>${exam.title}</td>

                <td>${exam.date}</td>

                <td>

                    <button
                        class="primary-btn delete-btn"
                        data-id="${examDoc.id}">

                        Delete

                    </button>

                </td>

            </tr>

        `;

    });

    document.querySelectorAll(".delete-btn").forEach(btn => {

        btn.addEventListener("click", async () => {

            await deleteDoc(doc(db, "exams", btn.dataset.id));

            loadExams();

        });

    });

}

// ---------------- Add Exam ----------------

addExamBtn.addEventListener("click", async () => {

    const title = examName.value.trim();
    const date = examDate.value;

    if (title === "" || date === "") {

        alert("Please fill all fields.");
        return;

    }

    await addDoc(examsRef, {

        title: title,
        date: date,
        source: "manual"

    });

    examName.value = "";
    examDate.value = "";

    loadExams();

});

// ---------------- Initial Load ----------------

loadExams();