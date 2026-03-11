const { v4: uuidv4 } = require("uuid");

// Parking spots available in the parking lot
const parkingSpots = [
  { id: uuidv4(), type: "motorcycle", available: true },
  { id: uuidv4(), type: "car", available: true },
  { id: uuidv4(), type: "car", available: true },
  { id: uuidv4(), type: "bus", available: true }
];

// Vehicles currently in system
const vehicles = [];

// Parking transactions
const transactions = [];

module.exports = {
  parkingSpots,
  vehicles,
  transactions
};