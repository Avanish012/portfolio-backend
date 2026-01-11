const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect(
  "mongodb+srv://avanish:avanish123@@@portfolio.k3g4qpd.mongodb.net/portfolio"
).then(() => console.log("MongoDB Connected"));


const Contact = mongoose.model("Contact", {
  name: String,
  email: String,
  message: String
});


app.post("/contact", async (req, res) => {
  await Contact.create(req.body);
  res.json({ success: true });
});

app.listen(3000, () => console.log("Server Started"));