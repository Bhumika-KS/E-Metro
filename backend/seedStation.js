const mongoose = require("mongoose");
require("dotenv").config();

const Station = require("./models/Station");

const stations = [
  {
    name: "Baiyappanahalli",
    code: "BYP",
    line: "Purple Line",
    order: 1
  },
  {
    name: "Swami Vivekananda Road",
    code: "SVR",
    line: "Purple Line",
    order: 2
  },
  {
    name: "Indiranagar",
    code: "IND",
    line: "Purple Line",
    order: 3
  },
  {
    name: "Halasuru",
    code: "HAL",
    line: "Purple Line",
    order: 4
  },
  {
    name: "Trinity",
    code: "TRI",
    line: "Purple Line",
    order: 5
  },
  {
    name: "MG Road",
    code: "MGR",
    line: "Purple Line",
    order: 6
  },
  {
    name: "Cubbon Park",
    code: "CBP",
    line: "Purple Line",
    order: 7
  },
  {
    name: "Vidhana Soudha",
    code: "VID",
    line: "Purple Line",
    order: 8
  },
  {
    name: "Majestic",
    code: "MJS",
    line: "Purple Line",
    order: 9
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Station.deleteMany();

    await Station.insertMany(stations);

    console.log("Stations added successfully");

    await mongoose.connection.close();

    console.log("Database connection closed");
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

seedDatabase();