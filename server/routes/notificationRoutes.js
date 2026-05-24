const express =
require("express");

const router =
express.Router();

const {

  getNotifications,

  markRead,

} = require(

  "../controllers/notificationController"
);


// GET

router.get(

  "/:userId",

  getNotifications
);


// READ

router.put(

  "/read/:id",

  markRead
);


module.exports =
router;