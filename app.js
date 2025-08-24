// Chat simple en JS plano
const messagesDiv = document.getElementById("messages");
const input = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(text, sender = "Tú") {
  const msg = document.createElement("div");
  msg.textContent = sender + ": " + text;
  messagesDiv.appendChild(msg);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

sendBtn.addEventListener("click", () => {
  if (input.value.trim() !== "") {
    addMessage(input.value);
    input.value = "";
  }
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendBtn.click();
  }
});
