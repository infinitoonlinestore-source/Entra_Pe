// Importar Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getFirestore, doc, setDoc, getDoc, onSnapshot, collection, addDoc, query, orderBy } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

// Configuración de tu proyecto (sácala de Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyAM3OuunMEZ5PnUR4UPVLxTPQ1ow5s7dWE",
  authDomain: "infinito-b40eb.firebaseapp.com",
  projectId: "infinito-b40eb",
  storageBucket: "infinito-b40eb.firebasestorage.app",
  messagingSenderId: "304579190175",
  appId: "1:304579190175:web:7f6f83d5c66920bda1b1aa",
  measurementId: "G-R0KE0WQ6M1"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Sala fija (ejemplo)
const roomId = "sala-demo";
const roomRef = doc(db, "rooms", roomId);

let player;

// Cargar el video de YouTube
function onYouTubeIframeAPIReady() {
  player = new YT.Player("player", {
    height: "390",
    width: "640",
    videoId: "ODazeQgeFjw",
    events: {
      onReady: async () => {
        // Obtener datos de la sala
        const snap = await getDoc(roomRef);
        if (snap.exists()) {
          const data = snap.data();
          if (data.startedAt) {
            const seconds = Math.floor((Date.now() - data.startedAt) / 1000);
            player.seekTo(seconds, true);
            player.playVideo();
          }
        }
      }
    }
  });
}
window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;

// CHAT
const messagesDiv = document.getElementById("messages");
const msgInput = document.getElementById("msgInput");
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", async () => {
  if (msgInput.value.trim() !== "") {
    await addDoc(collection(db, "rooms", roomId, "messages"), {
      text: msgInput.value,
      ts: Date.now()
    });
    msgInput.value = "";
  }
});

// Escuchar mensajes en tiempo real
const q = query(collection(db, "rooms", roomId, "messages"), orderBy("ts"));
onSnapshot(q, (snap) => {
  messagesDiv.innerHTML = "";
  snap.forEach(doc => {
    const d = doc.data();
    const div = document.createElement("div");
    div.textContent = d.text;
    messagesDiv.appendChild(div);
  });
});
