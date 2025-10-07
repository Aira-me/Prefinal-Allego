const express = require("express");
const app = express();
const port = 3005;
const passengerRouter = require("./routes/passenger");
const bookingRouter = require("./routes/booking");
const flightRouter = require("./routes/flight");

app.use("/api/passenger", passengerRouter);
app.use("/api/booking", bookingRouter);
app.use("/api/flight", flightRouter);

app.use(express.json());

  db.sequelize.sync().then(() => {
  app.listen(port, () =>
    console.log(`This listen to http://localhost:${port}`)
  );
});

