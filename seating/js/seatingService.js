import { db } from "../firebase.js";

import {
    doc,
    getDoc,
    setDoc,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

import { generateSeating } from "./seatingGenerator.js";
import { CSEA, CSEB, CSEC } from "./studentData.js";

function getTodayDate() {
    return new Date().toISOString().split("T")[0];
}

// ---------------- Holiday Check ----------------

async function isHoliday() {

    const today = getTodayDate();

    const snapshot = await getDocs(collection(db, "holidays"));

    for (const holiday of snapshot.docs) {

        const data = holiday.data();

        if (today >= data.from && today <= data.to) {

            return data.title;

        }

    }

    return null;

}

// ---------------- Exam Check ----------------

async function isExam() {

    const today = getTodayDate();

    const snapshot = await getDocs(collection(db, "exams"));

    for (const exam of snapshot.docs) {

        const data = exam.data();

        if (today >= data.from && today <= data.to) {

            return data.title;

        }

    }

    return null;

}

export async function getTodaySeating(section) {

    // ---------------- Holiday ----------------

    const holiday = await isHoliday();

    if (holiday) {

        throw new Error("Holiday : " + holiday);

    }

    // ---------------- Exam ----------------

    const exam = await isExam();

    if (exam) {

        throw new Error("Exam : " + exam);

    }

    const today = getTodayDate();

    const docId = `${today}_${section}`;

    const docRef = doc(db, "dailySeating", docId);

    const snap = await getDoc(docRef);

    if (snap.exists()) {

        return snap.data().benches;

    }

    let students = [];

    switch (section) {

        case "CSEA":
            students = CSEA;
            break;

        case "CSEB":
            students = CSEB;
            break;

        case "CSEC":
            students = CSEC;
            break;

    }

    const benches = generateSeating([...students]);

    await setDoc(docRef, {
        benches
    });

    return benches;

}