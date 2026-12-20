require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to bicycle rental application." });
});

require("./app/routes/client.routes")(app, "/api/clients");
require("./app/routes/station.routes")(app, "/api/stations");
require("./app/routes/bicycle.routes")(app, "/api/bicycles");
require("./app/routes/tariff-version.routes")(app, "/api/tariff-versions");
require("./app/routes/rental.routes")(app, "/api/rentals");
require("./app/routes/rental-bicycle.routes")(app, "/api/rental-bicycles");

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
