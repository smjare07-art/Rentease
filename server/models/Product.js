const mongoose =
require("mongoose");

const productSchema =
new mongoose.Schema(

  {

    // TITLE

    title: {

      type: String,

      required: true,
    },


    // CATEGORY

    category: {

      type: String,

      required: true,
    },


    // IMAGE

    image: {

      type: String,

      required: true,
    },


    // RENT PRICE

    monthlyRent: {

      type: Number,

      required: true,
    },


    // RENT TYPE

    rentalType: {

      type: String,

      enum: [

        "day",

        "week",

        "month",

      ],

      default: "month",
    },


    // BOOKED DATES

    bookedDates: [

      {

        startDate: Date,

        endDate: Date,

        quantity: Number,

      },

    ],


    // SECURITY DEPOSIT

    deposit: {

      type: Number,

      required: true,
    },


    // TOTAL STOCK

    stock: {

      type: Number,

      default: 1,
    },


    // REMAINING STOCK

    remainingStock: {

      type: Number,

      default: 1,
    },


    // DELIVERY AVAILABLE

    deliveryAvailable: {

      type: Boolean,

      default: true,
    },


    // DESCRIPTION

    description: {

      type: String,
    },


    // AVAILABLE OR NOT

    availability: {

      type: Boolean,

      default: true,
    },


    // PRODUCT CONDITION

    condition: {

      type: String,

      enum: [

        "New",

        "Excellent",

        "Good",

        "Average",

      ],

      default: "Good",
    },


    // CITY

   // ADDRESS

address: {

  fullAddress: {
    type: String,
    required: true,
  },

  pincode: {
    type: String,
    required: true,
  },

  area: {
    type: String,
  },

  city: {
    type: String,
  },

  district: {
    type: String,
  },

  state: {
    type: String,
  },

},


    // DELIVERY CHARGE

    deliveryCharge: {

      type: Number,

      default: 0,
    },


    // TOTAL BOOKINGS

    totalBookings: {

      type: Number,

      default: 0,
    },


    // RATING

    rating: {

      type: Number,

      default: 4.5,
    },


    // VENDOR

    vendor: {

      type:
      mongoose.Schema.Types.ObjectId,

      ref: "User",
    },

  },

  {

    timestamps: true,

  }
);

module.exports =
mongoose.model(

  "Product",

  productSchema

);