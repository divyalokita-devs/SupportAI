async function loadTickets() {

    try {

        const response = await fetch("http://localhost:5000/api/tickets");

        const tickets = await response.json();

        const table = document.getElementById("ticketTable");

        table.innerHTML = "";

        const keyword = document
        .getElementById("searchTicket")
        .value
        .toLowerCase();

        const selectedStatus = document
        .getElementById("statusFilter")
        .value;

        const selectedPriority = document
        .getElementById("priorityFilter")
        .value;

     const filteredTickets = tickets.filter(ticket => {

    const matchesSearch =
    ticket.customer.toLowerCase().includes(keyword) ||
    ticket.issue.toLowerCase().includes(keyword) ||
    ticket.status.toLowerCase().includes(keyword) ||
    ticket.priority.toLowerCase().includes(keyword);

  const matchesStatus =
      selectedStatus === "All" ||
      ticket.status === selectedStatus;

  const matchesPriority =
      selectedPriority === "All" ||
      ticket.priority === selectedPriority;

  return matchesSearch && matchesStatus && matchesPriority;

});

filteredTickets.forEach(ticket => {

            table.innerHTML += `
                <tr>
                    <td>${ticket._id.slice(-6)}</td>
                    <td>${ticket.customer}</td>
                    <td>${ticket.issue}</td>
                    <td><span class="status ${ticket.status.toLowerCase()}">${ticket.status}</span></td>
                    <td><span class="priority ${ticket.priority.toLowerCase()}">${ticket.priority}</span></td>
                    <td>${ticket.assignedTo}</td>

                    <td>
                        <button onclick="summarizeTicket('${ticket._id}')">🤖</button>
                        <button onclick="generateReply('${ticket._id}')">📧</button>
                        <button onclick="editTicket('${ticket._id}')">✏️</button>
                        <button onclick="deleteTicket('${ticket._id}')">🗑️</button>
                    </td>     

                </tr>
            `;

        });

    } catch (error) {

        console.error(error);

    }

}

loadTickets();

const saveBtn = document.getElementById("saveTicket");

saveBtn.addEventListener("click", async () => {

    const customer = document.getElementById("customer").value;
    const issue = document.getElementById("issue").value;
    const priority = document.getElementById("priority").value;
    const assignedTo = document.getElementById("assignedTo").value;

    try {

        await fetch("http://localhost:5000/api/tickets", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
            customer,
            issue,
            priority,
            status: "Open",
            assignedTo
           })

        });

        loadTickets();

        modal.style.display = "none";

    } catch (err) {

        console.error(err);

    }

});

// -------------------------
// Ticket Modal
// -------------------------

const modal = document.getElementById("ticketModal");

let editingTicketId = null;

document.getElementById("newTicketBtn").addEventListener("click", () => {

    modal.style.display = "flex";

});

document.getElementById("closeModal").addEventListener("click", () => {

    modal.style.display = "none";

});

async function deleteTicket(id) {

    const confirmDelete = confirm("Delete this ticket?");

    if (!confirmDelete) return;

    try {

        await fetch(`http://localhost:5000/api/tickets/${id}`, {

            method: "DELETE"

        });

        loadTickets();

    } catch (err) {

        console.error(err);

    }

}

async function summarizeTicket(id) {

    try {

        // Get all tickets
        const response = await fetch("http://localhost:5000/api/tickets");
        const tickets = await response.json();

        // Find the selected ticket
        const ticket = tickets.find(t => t._id === id);

        if (!ticket) {
            alert("Ticket not found.");
            return;
        }

        // Send ticket to Gemini
        const aiResponse = await fetch("http://localhost:5000/api/summarize", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(ticket)

        });

        const data = await aiResponse.json();

        alert("🤖 AI Summary:\n\n" + data.summary);

    } catch (err) {

        console.error(err);

        alert("Failed to generate AI summary.");

    }

}

async function generateReply(id) {

    try {

        // Get all tickets
        const response = await fetch("http://localhost:5000/api/tickets");
        const tickets = await response.json();

        // Find selected ticket
        const ticket = tickets.find(t => t._id === id);

        if (!ticket) {

            alert("Ticket not found.");

            return;

        }

        // Call Gemini API
        const aiResponse = await fetch("http://localhost:5000/api/reply", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(ticket)

        });

        const data = await aiResponse.json();

        console.log(data);

        alert("📧 AI Email Reply:\n\n" + data.reply);

    } catch (err) {

        console.error(err);

        alert("Failed to generate email.");

    }

}

async function editTicket(id) {

    editingTicketId = id;

    try {

        const response = await fetch("http://localhost:5000/api/tickets");

        const tickets = await response.json();

        const ticket = tickets.find(t => t._id === id);

        document.getElementById("customer").value = ticket.customer;
        document.getElementById("issue").value = ticket.issue;
        document.getElementById("priority").value = ticket.priority;
        document.getElementById("assignedTo").value = ticket.assignedTo;

        modal.style.display = "flex";

    } catch (err) {

        console.error(err);

    }

}

document
    .getElementById("searchTicket")
    .addEventListener("keyup", loadTickets);

document
    .getElementById("statusFilter")
    .addEventListener("change", loadTickets);   
document
    .getElementById("priorityFilter")
    .addEventListener("change", loadTickets);