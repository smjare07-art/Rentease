const express =
require("express");

const router =
express.Router();

const {

  createRequest,

  getUserRequests,

  getVendorRequests,

  resolveRequest,

} = require(

  "../controllers/maintenanceController"
);


// CREATE

router.post(

  "/create",

  createRequest
);


// USER

router.get(

  "/user/:userId",

  getUserRequests
);


// VENDOR

router.get(

  "/vendor/:vendorId",

  getVendorRequests
);


// RESOLVE

router.put(

  "/resolve/:id",

  resolveRequest
);


module.exports =
router;