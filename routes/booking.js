const express = require("express");
const router = express.Router();

const { Booking, Flight, Passenger } = require("../models");

router.post("/new", async (req, res) => {
  try {
    const booking = req.body;
    const createdBooking = await Booking.create(booking);
    res.status(201).send({
      message: "Successfully created",
      booking: createdBooking,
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
    const { flight_id } = req.query;
     const { passenger_id } = req.query;  
    const whereClause = flight_id ? { flight_id,passenger_id } : {};

    
   

    const listOfBooking = await Booking.findAll({
      attributes: ["booking_date", "seat_number", "status"],
      include: {
        model: Flight,
        attributes: ["name","departure","arrival","departure_time","arrival_time","available_seats","price"],
        model: Passenger,
        attributes:["full_name","email","phone"]
      },
      where: whereClause,
    });
    res.status(200).json(listOfBookijng);
  } catch (error) {
    res.status(500).send({
      message: "An error occurred while retrieving booking data",
      error: error.message,
    });
  }
});

router.get("/booking/:id", async(req,res)=>{
    })

      router.get("/flight/:id", async(req,res)=>{
      const flightId = req.params.id
      try{
        const bookingList= await Booking.findAll({
          where: {FlightId: flightId} })
        res.status(200).json(bookingList)
      }  catch (error) {
    res.status(500).send({
      message: "An error occurred while retrieving workout data",
      error,})
    }
  })


router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { seat_number, status } = req.body;

    const [updatedRows] = await Booking.update(
      {
        seat_number,
        status,
        flight_id:flight,
      },
      { where: { id } }
    );

    if (updatedRows === 0) {
      return res.status(404).send({ message: "Booking not found" });
    }

    res.status(200).send({ message: "Successfully Updated" });
  } catch (error) {
    res.status(500).send({
      message: "An error occurred while updating",
      error: error.message,
    });
  }
});


router.delete("/:id", async (req, res) => {
    const id = req.params.id;
  try {
  
    const deletedBooking = await Workout.destroy({ where: { id:id } });
    res.status(200).send({ message: "Successfully deleted",
      booking: deletedBooking,
     });
     console.log(deletedBooking)
  } catch (error) {
    res.status(500).send({
      message: "An error occurred while deleting booking",
      error,
    });
  }
});

module.exports = router;
