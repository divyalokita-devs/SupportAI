const { GoogleGenerativeAI } = require("@google/generative-ai");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const Ticket = require("./models/Ticket");

const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require("mongoose");

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(
    "mongodb+srv://supportadmin:SupportAI123@supportai.phgo3qc.mongodb.net/supportai?retryWrites=true&w=majority&appName=SupportAI"
  )
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

// Dashboard API
 // Dashboard API
app.get("/api/dashboard", async (req, res) => {
  try {
    const openTickets = await Ticket.countDocuments({ status: "Open" });
    const resolvedToday = await Ticket.countDocuments({ status: "Resolved" });
    const totalTickets = await Ticket.countDocuments();

    res.json({
      openTickets,
      aiAccuracy: "95%",
      resolvedToday,
      activeAgents: 5,
      totalTickets
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message
    });
  }
});

// Tickets API
app.get("/api/tickets", async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.json(tickets);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message
    });
  }
});

// Create Ticket API
app.post("/api/tickets", async (req, res) => {

  try {

    const ticket = await Ticket.create(req.body);

    res.status(201).json(ticket);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });

  }

});

// Delete Ticket API
app.delete("/api/tickets/:id", async (req, res) => {

    try {

        await Ticket.findByIdAndDelete(req.params.id);

        res.json({
            message: "Ticket deleted successfully"
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: err.message
        });

    }

});

// AI Assistant API
app.post("/api/assistant", async (req, res) => {

    try {

        const { message } = req.body;

        const model = genAI.getGenerativeModel({
           model: "gemini-2.0-flash"
          });
      

        const result = await model.generateContent(message);

        const response = await result.response;

        res.json({
            reply: response.text()
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: err.message
        });

    }

});

// AI Ticket Summary API
app.post("/api/summarize", async (req, res) => {

    try {

        const { customer, issue, status, priority, assignedTo } = req.body;

        const prompt = `
        Summarize this customer support ticket in 3-4 lines.

        Customer: ${customer}
        Issue: ${issue}
        Status: ${status}
        Priority: ${priority}
        Assigned To: ${assignedTo}
        `;

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash"
        });

        const result = await model.generateContent(prompt);

        const response = await result.response;

        res.json({
            summary: response.text()
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: err.message
        });

    }

});

// AI Email Reply API
app.post("/api/reply", async (req, res) => {

    try {

        const { customer, issue, status, priority } = req.body;

        const prompt = `
Write a professional customer support email.

Customer Name: ${customer}
Issue: ${issue}
Status: ${status}
Priority: ${priority}

The email should:
- Be polite and professional.
- Explain that the support team is working on the issue.
- Thank the customer for their patience.
- End with "SupportAI Team".
`;

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash"
        });

        const result = await model.generateContent(prompt);

        const response = await result.response;

        res.json({
            reply: response.text()
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: err.message
        });

    }

});

app.get("/api/seed", async (req, res) => {
  try {
    await Ticket.deleteMany();

    await Ticket.insertMany([
      {
        customer: "John Smith",
        issue: "Payment Failed",
        status: "Open",
        priority: "High",
        assignedTo: "Sarah"
      },
      {
        customer: "Emily Brown",
        issue: "Refund Request",
        status: "Pending",
        priority: "Medium",
        assignedTo: "Mike"
      },
      {
        customer: "Alex Johnson",
        issue: "Login Issue",
        status: "Resolved",
        priority: "Low",
        assignedTo: "AI Bot"
      },
      {
        customer: "Sarah Wilson",
        issue: "Account Locked",
        status: "Open",
        priority: "Medium",
        assignedTo: "David"
      }
    ]);

    res.json({
      message: "Sample tickets inserted successfully!"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});