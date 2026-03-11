const express = require("express");

const parkingRoutes = require("./routes/parkingRoutes");

const app = express();

app.use(express.json());

app.use("/", parkingRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Smart Parking System running on port ${PORT}`);
});