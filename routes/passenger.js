const express = require("express");
const router = express.Router();

const {Passenger} = require("../models");



router.post("/new", async (req, res) => {
  try {
    const passenger = req.body;
    const createdPassenger = await Passenger.create(passenger);
    res.status(201).send({
      message: "Successfully created",
      passenger: createdPassenger,
    });
  } catch (error) {
    res.status(500).send({
      message: "Error creating workout",
      error: error.message,
    });
  }
});
router.get("/", async (req, res) => {
  try {
    const listOfPassenger = await Passenger.findAll();
    console.log(listOfPassenger);
    res.status(200).json(listOfPassenger);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving user data",
      error,
    });
  }
});
 module.exports = router;