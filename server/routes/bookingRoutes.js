const express =
require("express");

const router =
express.Router();

const {

  createBooking,

  getUserBookings,

  getAllBookings,

  createPaymentOrder,

  getVendorBookings,

  requestReturn,

  markAsReturned,

  downloadInvoice,

} = require(

  "../controllers/bookingController"
);


// CREATE PAYMENT ORDER

router.post(

  "/create-payment-order",

  createPaymentOrder
);


// CREATE BOOKING

router.post(

  "/create",

  createBooking
);


// USER BOOKINGS

router.get(

  "/user/:userId",

  getUserBookings
);


// ALL BOOKINGS

router.get(

  "/all",

  getAllBookings
);


// VENDOR BOOKINGS

router.get(

  "/vendor/:vendorId",

  getVendorBookings
);


// REQUEST RETURN

router.put(

  "/request-return/:id",

  requestReturn
);


// MARK RETURNED

router.put(

  "/mark-returned/:id",

  markAsReturned
);


// DOWNLOAD INVOICE

router.get(

  "/invoice/:id",

  downloadInvoice
);


module.exports =
router;