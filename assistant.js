const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userMessage");
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});

async function sendMessage() {

    const message = input.value.trim();

    if (!message) return;

    // User Message
    const userDiv = document.createElement("div");
    userDiv.className = "message user";
    userDiv.textContent = message;
    chatBox.appendChild(userDiv);

    input.value = "";

    // AI Placeholder
    const aiDiv = document.createElement("div");
    aiDiv.className = "message ai";
    aiDiv.textContent = "Thinking...";
    chatBox.appendChild(aiDiv);

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        const response = await fetch("http://localhost:5000/api/assistant", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })

        });

        const data = await response.json();
        console.log(data);

        aiDiv.innerHTML = data.reply;

    } catch (err) {

        aiDiv.innerHTML = "❌ Unable to connect to AI.";

        console.error(err);

    }

    chatBox.scrollTop = chatBox.scrollHeight;

}
