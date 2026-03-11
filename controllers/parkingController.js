const { v4: uuidv4 } = require("uuid");

const {
  parkingSpots,
  vehicles,
  transactions
} = require("../models/dataStore");

const calculateFee = require("../utils/feeCalculator");


// Vehicle Check-In
exports.checkIn = (req, res) => {

  const { licensePlate, vehicleType } = req.body;

  // Find available parking spot for vehicle type
  const spot = parkingSpots.find(
    s => s.type === vehicleType && s.available
  );

  if (!spot) {
    return res.json({ message: "No parking spot available for this vehicle type" });
  }

  // Mark spot as occupied
  spot.available = false;

  // Create vehicle record
  const vehicle = {
    id: uuidv4(),
    licensePlate,
    vehicleType
  };

  vehicles.push(vehicle);

  // Create parking transaction
  const transaction = {
    id: uuidv4(),
    vehicleId: vehicle.id,
    spotId: spot.id,
    entryTime: Date.now(),
    exitTime: null,
    fee: null
  };

  transactions.push(transaction);

  res.json({
    message: "Vehicle parked successfully",
    ticketId: transaction.id,
    spotId: spot.id
  });
};


// Vehicle Check-Out
exports.checkOut = (req, res) => {

  const { ticketId } = req.body;

  const transaction = transactions.find(t => t.id === ticketId);

  if (!transaction) {
    return res.json({ message: "Transaction not found" });
  }

  transaction.exitTime = Date.now();

  const vehicle = vehicles.find(v => v.id === transaction.vehicleId);

  const fee = calculateFee(
    vehicle.vehicleType,
    transaction.entryTime,
    transaction.exitTime
  );

  transaction.fee = fee;

  // Free the parking spot
  const spot = parkingSpots.find(s => s.id === transaction.spotId);
  spot.available = true;

  res.json({
    message: "Vehicle exited successfully",
    totalFee: fee
  });
};


// Check Available Spots
exports.getAvailability = (req, res) => {

  const availableSpots = parkingSpots.filter(s => s.available);

  res.json({
    availableCount: availableSpots.length,
    spots: availableSpots
  });
};