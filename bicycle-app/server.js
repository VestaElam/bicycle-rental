require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./app/models");

const app = express();

app.use(cors({
  origin: "http://localhost:8081"
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    message: "Bicycle rental application is running."
  });
});

const PORT = Number(process.env.NODE_DOCKER_PORT || 8085);

db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server is running on port ${PORT}.`);
    });
  })
  .catch((err) => {
    console.error("Failed to sync db:", err.message);
    process.exit(1);
  });