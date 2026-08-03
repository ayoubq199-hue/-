import {
db
} from "./firebase.js";

import {
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const cards = document.getElementById("videos");
const search = document.getElementById("search");

// البحث
search.addEventListener("input", () => {

    const value = search.value.toLowerCase();

    document.querySelectorAll(".card").forEach(card => {

        card.style.display =
        card.innerText.toLowerCase().includes(value)
        ? "block"
        : "none";

    });

});

// عرض الفيديوهات المحفوظة في الصفحة
async function loadVideos() {

    try {

        const snap = await getDocs(collection(db, "videos"));

        snap.forEach(doc => {

            const data = doc.data();

            const id = getYoutubeId(data.url);

            cards.innerHTML += `

            <div class="card">

            <img src="https://img.youtube.com/vi/${id}/hqdefault.jpg">

            <h3>${data.title}</h3>

            <p>${data.reader}</p>

            <a href="surah.html?id=${doc.id}">
            تشغيل
            </a>

            </div>

            `;

        });

    } catch (e) {

        console.log(e);

    }

}

// استخراج معرف فيديو يوتيوب
function getYoutubeId(url){

    try{

        if(url.includes("youtu.be/")){

            return url.split("youtu.be/")[1].split("?")[0];

        }

        if(url.includes("watch?v=")){

            return url.split("v=")[1].split("&")[0];

        }

        if(url.includes("/live/")){

            return url.split("/live/")[1].split("?")[0];

        }

        return "";

    }catch{

        return "";

    }

}

loadVideos();