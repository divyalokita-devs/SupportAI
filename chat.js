const sendBtn = document.getElementById("sendMessage");
const input = document.getElementById("chatInput");
const messages = document.getElementById("chatMessages");

sendBtn.onclick = sendMessage;

input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {

    const text = input.value.trim();

    if (!text) return;

    addMessage(text, "user");

    input.value = "";

    setTimeout(() => {

        const msg = text.toLowerCase();

        let reply = "";

        if (msg.includes("payment")) {

            reply =
                "I understand your payment issue. Please verify your payment method and try again. If the issue persists, we'll investigate immediately.";

        }

        else if (msg.includes("refund")) {

            reply =
                "Your refund request has been received. Refunds are generally processed within 3–5 business days.";

        }

        else if (msg.includes("login")) {

            reply =
                "Please try resetting your password. If you're still unable to log in, I'll help recover your account.";

        }

        else if (msg.includes("account")) {

            reply =
                "Your account issue has been noted. Our support team is checking it now.";

        }

        else {

            reply =
                "Thank you for contacting SupportAI. Our support team will respond shortly.";

        }

        addMessage(reply, "ai");

    }, 1000);

}

function addMessage(text, type) {

    const div = document.createElement("div");

    div.className = "message " + type;

    div.innerHTML = `
        ${text}
        <span class="time">${getTime()}</span>
    `;

    messages.appendChild(div);

    messages.scrollTop = messages.scrollHeight;

}

function getTime() {

    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}