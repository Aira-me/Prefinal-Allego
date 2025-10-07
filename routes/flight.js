const express = require("express");
const router = express.Router();


const {Flight } = require("../models");


router.post("/new", async (req, res) => {
  try {
    const flight = req.body;
    await Flight.create(flight);
    res.status(200).send({
      message: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "Message error",
    });
  }
});
router.get("/", async (req, res) => {
  try {
    const listOfFlight = await Flight.findAll();
    console.log(listOfFlight);
    res.status(200).json(listOfFlight);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving user data",
      error,
    });
  }
});


router.delete("/", async () => {});
module.exports = router;
