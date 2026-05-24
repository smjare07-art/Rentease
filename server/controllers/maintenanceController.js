const Maintenance =
require("../models/Maintenance");

const Booking =
require("../models/Booking");


// CREATE REQUEST

exports.createRequest =
async (req,res)=>{

  try {

    const {

      booking,

      user,

      product,

      issue,

    } = req.body;


    const request =
    await Maintenance.create({

      booking,

      user,

      product,

      issue,

    });


    res.status(201).json({

      message:
      "Maintenance Request Sent",

      request,
    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message
    });

  }
};



// GET USER REQUESTS

exports.getUserRequests =
async (req,res)=>{

  try {

    const requests =
    await Maintenance.find({

      user:req.params.userId
    })

    .populate("product")

    .sort({

      createdAt:-1
    });

    res.status(200).json(
      requests
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message
    });

  }
};



// GET VENDOR REQUESTS

exports.getVendorRequests =
async (req,res)=>{

  try {

    const requests =
    await Maintenance.find()

    .populate("product")

    .populate("user");


    const filtered =
    requests.filter(

      (request)=>

        request.product?.vendor
        ?.toString()

        ===

        req.params.vendorId
    );

    res.status(200).json(
      filtered
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message
    });

  }
};



// RESOLVE REQUEST

exports.resolveRequest =
async (req,res)=>{

  try {

    const request =
    await Maintenance.findById(

      req.params.id
    );


    request.status =
    "Resolved";


    await request.save();


    res.status(200).json({

      message:
      "Request Resolved"
    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message
    });

  }
};