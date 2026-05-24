const mongoose =
require("mongoose");

const maintenanceSchema =
new mongoose.Schema(

  {

    booking: {

      type:
      mongoose.Schema.Types.ObjectId,

      ref:"Booking",

      required:true,
    },


    user: {

      type:
      mongoose.Schema.Types.ObjectId,

      ref:"User",

      required:true,
    },


    product: {

      type:
      mongoose.Schema.Types.ObjectId,

      ref:"Product",

      required:true,
    },


    issue: {

      type:String,

      required:true,
    },


    status: {

      type:String,

      enum:[

        "Pending",

        "Resolved",

      ],

      default:"Pending",
    },

  },

  {

    timestamps:true,
  }
);

module.exports =
mongoose.model(

  "Maintenance",

  maintenanceSchema
);