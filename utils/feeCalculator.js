const rates = {
  motorcycle: 2,
  car: 5,
  bus: 10
};

function calculateFee(vehicleType, entryTime, exitTime) {

  const durationMilliseconds = exitTime - entryTime;

  const hours = Math.ceil(durationMilliseconds / (1000 * 60 * 60));

  const rate = rates[vehicleType];

  return hours * rate;
}

module.exports = calculateFee;