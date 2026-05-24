const Booking =
require("../models/Booking");

const Product =
require("../models/Product");

const razorpay =
require("../config/razorpay");

const transporter =
require("../config/mail");
const PDFDocument =
require("pdfkit");

const fs =
require("fs");

const path =
require("path");

// CREATE BOOKING

exports.createBooking =
async (req, res) => {

  try {

    const {

      user,

      product,

      quantity,

      startDate,

      endDate,

      totalAmount,

      deliveryAddress,

      paymentId,

    } = req.body;


    // FIND PRODUCT

    const foundProduct =
    await Product.findById(
      product
    );


    // PRODUCT NOT FOUND

    if (!foundProduct) {

      return res.status(404).json({

        message:
        "Product Not Found",

      });
    }


    // DATE CONFLICT CHECK

    const alreadyBooked =

    foundProduct.bookedDates.some(

      (booking)=>{

        return (

          new Date(startDate)

          <=

          new Date(
            booking.endDate
          )

          &&

          new Date(endDate)

          >=

          new Date(
            booking.startDate
          )

        );
      }
    );


    if (alreadyBooked) {

      return res.status(400).json({

        message:
        "Product Already Booked For Selected Dates",

      });
    }


    // STOCK CHECK

    if (

      foundProduct.remainingStock <
      quantity

    ) {

      return res.status(400).json({

        message:
        "Not Enough Stock",

      });
    }


    // CREATE BOOKING

    const booking =
    await Booking.create({

      user,

      product,

      quantity,

      startDate,

      endDate,

      totalAmount,


      // DEPOSIT

      depositAmount:
      foundProduct.deposit,


      // REMAINING

      remainingAmount:

      totalAmount -

      foundProduct.deposit,


      // ADDRESS

      deliveryAddress,


      // PAYMENT

      paymentStatus:
      "Paid",

      paymentId,


      // STATUS

      status:
      "Confirmed",

    });


    // REDUCE STOCK

    foundProduct.remainingStock -=
    quantity;


    // TOTAL BOOKINGS

    foundProduct.totalBookings +=
    1;


    // SAVE BOOKED DATES

    foundProduct.bookedDates.push({

      startDate,

      endDate,

      quantity,

    });


    // OUT OF STOCK

    if (

      foundProduct.remainingStock <= 0

    ) {

      foundProduct.availability =
      false;
    }


    // SAVE PRODUCT

    await foundProduct.save();


    // EMAIL

    const userData =
    await booking.populate("user");


    await transporter.sendMail({

      from:
      process.env.EMAIL_USER,

      to:
      userData.user.email,

      subject:
      "Booking Confirmed - RentEase",

      html: `

        <h1>
          Booking Successful 🎉
        </h1>

        <p>

          Your booking for

          <b>
            ${foundProduct.title}
          </b>

          has been confirmed.

        </p>

        <h3>
          Booking Details
        </h3>

        <p>
          Quantity:
          ${quantity}
        </p>

        <p>
          Total Rent:
          ₹${totalAmount}
        </p>

        <p>
          Deposit Paid:
          ₹${foundProduct.deposit}
        </p>

        <p>
          Start:
          ${startDate}
        </p>

        <p>
          End:
          ${endDate}
        </p>

      `,

    });


    res.status(201).json({

      message:
      "Booking Successful",

      booking,

    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};



// GET USER BOOKINGS

exports.getUserBookings =
async (req, res) => {

  try {

    const bookings =
    await Booking.find({

      user:req.params.userId

    })

    .populate("product")

    .sort({

      createdAt:-1

    });


    res.status(200).json(
      bookings
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};



// GET ALL BOOKINGS

exports.getAllBookings =
async (req, res) => {

  try {

    const bookings =
    await Booking.find()

    .populate("user")

    .populate("product")

    .sort({

      createdAt:-1

    });


    res.status(200).json(
      bookings
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};



// CREATE PAYMENT ORDER

exports.createPaymentOrder =
async (req, res) => {

  try {

    const {

      amount,

    } = req.body;


    const options = {

      amount:
      amount * 100,

      currency:
      "INR",

      receipt:
      "receipt_order",

    };


    const order =
    await razorpay.orders.create(
      options
    );


    res.status(200).json(
      order
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};



// GET VENDOR BOOKINGS

exports.getVendorBookings =
async (req, res) => {

  try {

    const vendorId =
    req.params.vendorId;


    const bookings =
    await Booking.find()

    .populate("user")

    .populate("product");


    const vendorBookings =
    bookings.filter(

      (booking)=>

        booking.product?.vendor
        ?.toString()

        ===

        vendorId

    );


    res.status(200).json(
      vendorBookings
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};



// REQUEST RETURN

exports.requestReturn =
async (req, res) => {

  try {

    const booking =
    await Booking.findById(

      req.params.id
    );


    if (!booking) {

      return res.status(404).json({

        message:
        "Booking Not Found",

      });
    }


    booking.returnRequested =
    true;


    await booking.save();


    const bookingData =
    await booking.populate("user");


    await transporter.sendMail({

      from:
      process.env.EMAIL_USER,

      to:
      bookingData.user.email,

      subject:
      "Return Request Submitted",

      html: `

        <h1>
          Return Request Sent 📦
        </h1>

        <p>

          Your return request
          has been submitted
          successfully.

        </p>

      `,

    });


    res.status(200).json({

      message:
      "Return Request Sent",

    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};



// MARK AS RETURNED

exports.markAsReturned =
async (req, res) => {

  try {

    const booking =
    await Booking.findById(

      req.params.id
    )

    .populate("product");


    if (!booking) {

      return res.status(404).json({

        message:
        "Booking Not Found",

      });
    }


    // RETURN STATUS

    booking.returnVerified =
    true;

    booking.returned =
    true;

    booking.status =
    "Completed";

    booking.paymentStatus =
    "Refunded";


    await booking.save();


    // PRODUCT UPDATE

    const product =
    await Product.findById(

      booking.product._id
    );


    product.remainingStock +=
    booking.quantity;


    // AVAILABLE AGAIN

    if (

      product.remainingStock > 0

    ) {

      product.availability =
      true;
    }


    await product.save();


    // EMAIL

    const bookingData =
    await booking.populate("user");


    await transporter.sendMail({

      from:
      process.env.EMAIL_USER,

      to:
      bookingData.user.email,

      subject:
      "Product Returned Successfully",

      html: `

        <h1>
          Product Returned ✅
        </h1>

        <p>

          Your product has been
          returned successfully.

        </p>

        <p>

          Deposit refund process
          has been initiated.

        </p>

      `,

    });


    res.status(200).json({

      message:
      "Product Returned Successfully",

    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};
exports.downloadInvoice =
async (req,res)=>{

  try {

    const booking =
    await Booking.findById(

      req.params.id
    )

    .populate("product")

    .populate("user");


    if (!booking) {

      return res.status(404).json({

        message:
        "Booking Not Found",
      });
    }


    // PDF

    const doc =
    new PDFDocument();


    const fileName =
    `invoice-${booking._id}.pdf`;


    res.setHeader(

      "Content-Type",

      "application/pdf"
    );


    res.setHeader(

      "Content-Disposition",

      `attachment; filename=${fileName}`
    );


    doc.pipe(res);


    // TITLE

    doc.fontSize(25)

    .text(

      "RentEase Invoice",

      {

        align:"center"
      }
    );


    doc.moveDown();


    // DETAILS

    doc.fontSize(16)

    .text(

      `Booking ID: ${booking._id}`
    );

    doc.text(

      `Customer: ${booking.user.name}`
    );

    doc.text(

      `Product: ${booking.product.title}`
    );

    doc.text(

      `Quantity: ${booking.quantity}`
    );

    doc.text(

      `Start Date: ${booking.startDate}`
    );

    doc.text(

      `End Date: ${booking.endDate}`
    );

    doc.text(

      `Deposit Paid: ₹${booking.depositAmount}`
    );

    doc.text(

      `Total Amount: ₹${booking.totalAmount}`
    );

    doc.text(

      `Payment Status: ${booking.paymentStatus}`
    );


    doc.moveDown();

    doc.fontSize(18)

    .text(

      "Delivery Address",

      {

        underline:true
      }
    );


    doc.fontSize(14)

    .text(

      booking.deliveryAddress
      ?.fullAddress || ""
    );

    doc.text(

      booking.deliveryAddress
      ?.city || ""
    );

    doc.text(

      booking.deliveryAddress
      ?.pincode || ""
    );


    doc.moveDown();

    doc.fontSize(18)

    .text(

      "Thank You For Using RentEase ❤️",

      {

        align:"center"
      }
    );


    doc.end();

  }

  catch (error) {

    res.status(500).json({

      message:error.message
    });

  }
};