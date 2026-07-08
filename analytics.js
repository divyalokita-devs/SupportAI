async function loadAnalytics() {

    try {

        const response = await fetch("http://localhost:5000/api/tickets");

        const tickets = await response.json();

        document.getElementById("totalTickets").textContent = tickets.length;

        const open = tickets.filter(ticket => ticket.status === "Open").length;

        const resolved = tickets.filter(ticket => ticket.status === "Resolved").length;

        const pending = tickets.filter(ticket => ticket.status === "Pending").length;

        document.getElementById("openTickets").textContent = open;
        document.getElementById("resolvedTickets").textContent = resolved;
        document.getElementById("pendingTickets").textContent = pending;

       const ctx = document.getElementById("ticketChart");

       console.log(ctx);
       console.log(typeof Chart);

new Chart(ctx, {

    type: "pie",

    data: {

        labels: ["Open", "Resolved", "Pending"],

        datasets: [{

            data: [open, resolved, pending],

            backgroundColor: [
                "#3B82F6",
                "#22C55E",
                "#F59E0B"
            ]

        }]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                position: "bottom"

            }

        }

    }

});

    } catch (err) {

        console.error(err);

    }

}

loadAnalytics();

