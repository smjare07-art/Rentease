require("dotenv").config();

const express = require("express");

const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes =
  require("./routes/authRoutes");

const productRoutes =
  require("./routes/productRoutes");
const cartRoutes =
require("./routes/cartRoutes");
const bookingRoutes =
require("./routes/bookingRoutes");
const maintenanceRoutes =
require("./routes/maintenanceRoutes");
const notificationRoutes =
require("./routes/notificationRoutes");

const app = express();


// DATABASE CONNECT
connectDB();


// MIDDLEWARE
app.use(cors());

app.use(express.json());


// STATIC FOLDER
app.use(
  "/uploads",
  express.static("uploads")
);


// ROUTES
app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/products",
  productRoutes
);

  app.use(
  "/api/cart",
  cartRoutes
);
app.use(
  "/api/bookings",
  bookingRoutes
);
app.use(
  "/api/maintenance",
  maintenanceRoutes
);
app.use(
  "/api/notifications",
  notificationRoutes
);
// TEST ROUTE
app.get("/", (req, res) => {

  res.send(
    "RentEase Backend Running 🚀"
  );

});


// SERVER
app.listen(process.env.PORT, () => {

  console.log(
    `Server running on ${process.env.PORT}`
  );

});