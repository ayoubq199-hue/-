import { db } from "./firebase.js";

import {
doc,
getDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const title = document.getElementById("title");
const player = document.getElementById("player");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// الفيديوهات الثابتة
const defaultVideos = {
    "1": {
        title: "التلاوة الأولى",
        url: "https://youtu.be/sf3EEWjWK90?si=COIhDMR4GccFVAt3"
    },
    "2": {
        title: "التلاوة الثانية",
        url: "https://www.youtube.com/live/JgGS0nAbV5A?si=ODBuqCdXNd8LjlUa"
    },
    "3": {
        title: "التلاوة الثالثة",
        url: "https://youtu.be/nOroJh6qpqY?si=nfDiKjv-Q_wOZqZr"
    }
};

if (defaultVideos[id]) {

    title.textContent = defaultVideos[id].title;

    player.src = "https://www.youtube.com/embed/" + getYoutubeId(defaultVideos[id].url);

} else {

    loadVideo(id);

}

async function loadVideo(docId) {

    try {

        const ref = doc(db, "videos", docId);

        const snap = await getDoc(ref);

        if (!snap.exists()) {

            title.textContent = "التلاوة غير موجودة";

            return;

        }

        const data = snap.data();

        title.textContent = data.title;

        player.src = "https://www.youtube.com/embed/" + getYoutubeId(data.url);

    } catch (e) {

        console.log(e);

        title.textContent = "حدث خطأ";

    }

}

function getYoutubeId(url) {

    if (url.includes("youtu.be/")) {

        return url.split("youtu.be/")[1].split("?")[0];

    }

    if (url.includes("watch?v=")) {

        return url.split("v=")[1].split("&")[0];

    }

    if (url.includes("/live/")) {

        return url.split("/live/")[1].split("?")[0];

    }

    return "";

}