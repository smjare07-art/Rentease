const mongoose =
require("mongoose");

const bookingSchema =
new mongoose.Schema(

  {

    // USER

    user: {

      type:
      mongoose.Schema.Types.ObjectId,

      ref: "User",

      required: true,
    },


    // PRODUCT

    product: {

      type:
      mongoose.Schema.Types.ObjectId,

      ref: "Product",

      required: true,
    },


    // QUANTITY

    quantity: {

      type: Number,

      required: true,
    },


    // RENT START DATE

    startDate: {

      type: Date,

      required: true,
    },


    // RENT END DATE

    endDate: {

      type: Date,

      required: true,
    },


    // TOTAL RENT

    totalAmount: {

      type: Number,

      required: true,
    },


    // SECURITY DEPOSIT

    depositAmount: {

      type: Number,

      default: 0,
    },


    // REMAINING PAYMENT

    remainingAmount: {

      type: Number,

      default: 0,
    },


    // DELIVERY ADDRESS

    deliveryAddress: {

      fullAddress: {

        type: String,

        required: true,
      },

      city: {

        type: String,

        required: true,
      },

      pincode: {

        type: String,

        required: true,
      },

      latitude: Number,

      longitude: Number,

    },


    // PAYMENT

    paymentStatus: {

      type: String,

      enum: [

        "Pending",

        "Paid",

        "Failed",

        "Refunded",

      ],

      default: "Pending",
    },


    paymentId: {

      type: String,

      default: "",
    },


    // RETURN SYSTEM

    returnRequested: {

      type: Boolean,

      default: false,
    },


    returnVerified: {

      type: Boolean,

      default: false,
    },


    returned: {

      type: Boolean,

      default: false,
    },


    // BOOKING STATUS

    status: {

      type: String,

      enum: [

        "Pending",

        "Confirmed",

        "Completed",

        "Cancelled",

      ],

      default: "Pending",
    },

  },

  {

    timestamps: true,

  }
);

module.exports =
mongoose.model(

  "Booking",

  bookingSchema

);