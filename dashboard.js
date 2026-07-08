// -------------------------
// Load Dashboard Statistics
// -------------------------

async function loadDashboard() {
    try {
        const response = await fetch("http://localhost:5000/api/dashboard");
        const data = await response.json();

        document.getElementById("openTickets").textContent = data.openTickets;
        document.getElementById("aiAccuracy").textContent = data.aiAccuracy;
        document.getElementById("resolvedToday").textContent = data.resolvedToday;
        document.getElementById("activeAgents").textContent = data.activeAgents;

    } catch (error) {
        console.error("Dashboard Error:", error);
    }
}

// -------------------------
// Load Recent Tickets
// -------------------------

async function loadRecentTickets() {
    try {
        const response = await fetch("http://localhost:5000/api/tickets");
        const tickets = await response.json();

        const table = document.getElementById("recentTickets");

        table.innerHTML = "";

        tickets.slice(0, 3).forEach(ticket => {

            table.innerHTML += `
                <tr>
                    <td>${ticket._id.slice(-6)}</td>
                    <td>${ticket.customer}</td>
                    <td>${ticket.issue}</td>
                    <td>
                        <span class="status ${ticket.status.toLowerCase()}">
                            ${ticket.status}
                        </span>
                    </td>
                    <td>
                        <span class="priority ${ticket.priority.toLowerCase()}">
                            ${ticket.priority}
                        </span>
                    </td>
                </tr>
            `;

        });

    } catch (error) {
        console.error("Ticket Error:", error);
    }
}

loadDashboard();
loadRecentTickets();