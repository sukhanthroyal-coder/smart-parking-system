const express = require("express");

const router = express.Router();

const parkingController = require("../controllers/parkingController");


// Vehicle Entry
router.post("/checkin", parkingController.checkIn);


// Vehicle Exit
router.post("/checkout", parkingController.checkOut);


// Check available parking spots
router.get("/availability", parkingController.getAvailability);


module.exports = router;