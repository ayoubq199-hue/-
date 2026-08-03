import { db } from "./firebase.js";

import {
collection,
addDoc,
serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const form = document.getElementById("videoForm");
const message = document.getElementById("message");

// البريد المسموح له بالنشر
const ADMIN_EMAIL = "ayoubq199@gmail.com";

// التحقق من المدير
const email = prompt("أدخل البريد الإلكتروني:");

if (email !== ADMIN_EMAIL) {

    alert("ليس لديك صلاحية الدخول.");

    window.location.href = "index.html";

}

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const title = document.getElementById("title").value.trim();

    const reader = document.getElementById("reader").value.trim();

    const url = document.getElementById("url").value.trim();

    const category = document.getElementById("category").value;

    if (!title || !reader || !url) {

        message.style.color = "red";

        message.textContent = "يرجى ملء جميع الحقول.";

        return;

    }

    try {

        await addDoc(collection(db, "videos"), {

            title,

            reader,

            url,

            category,

            createdAt: serverTimestamp()

        });

        message.style.color = "green";

        message.textContent = "تمت إضافة التلاوة بنجاح.";

        form.reset();

    } catch (error) {

        console.error(error);

        message.style.color = "red";

        message.textContent = "حدث خطأ أثناء الإضافة.";

    }

});