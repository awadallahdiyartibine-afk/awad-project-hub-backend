const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const projectRoutes = require("./routes/project.routes");
const transactionRoutes = require("./routes/transaction.routes");
const noteRoutes = require("./routes/note.routes");
const imageRoutes = require("./routes/image.routes");
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/projects", projectRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/notes", noteRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/images", imageRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Awad Project Hub API running 🚀" });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );
  })
  .catch(err => console.error("❌ MongoDB error", err));
