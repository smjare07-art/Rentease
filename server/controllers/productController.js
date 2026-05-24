const Product =
require("../models/Product");


// ADD PRODUCT

exports.addProduct =
async (req, res) => {

  try {

    const {

      title,

      category,

      monthlyRent,

      rentalType,

      stock,

      deliveryAvailable,

      deliveryCharge,

      deposit,

      description,

      condition,

      vendor,

      fullAddress,

      pincode,

      area,

      city,

      district,

      state,

    } = req.body;


    const product =
    await Product.create({

      title,

      category,

      monthlyRent,

      rentalType,

      stock,

      remainingStock: stock,

      deliveryAvailable,

      deliveryCharge,

      deposit,

      description,

      condition,

      vendor,

      image:
      req.file.filename,


      // ADDRESS

      address: {

        fullAddress,

        pincode,

        area,

        city,

        district,

        state,

      },

    });


    res.status(201).json({

      message:
      "Product Added Successfully",

      product,

    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};

// GET VENDOR PRODUCTS

exports.getVendorProducts =
async (req, res) => {

  try {

    const products =
    await Product.find();

    res.status(200).json(
      products
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};


// DELETE PRODUCT

exports.deleteProduct =
async (req, res) => {

  try {

    await Product.findByIdAndDelete(

      req.params.id

    );

    res.status(200).json({

      message:
      "Product Deleted"

    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};


// UPDATE PRODUCT

exports.updateProduct =
async (req, res) => {

  try {

    const updated =
    await Product.findByIdAndUpdate(

      req.params.id,

      req.body,

      { new:true }

    );

    res.status(200).json({

      message:
      "Product Updated",

      updated,

    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};


// GET ALL PRODUCTS

exports.getAllProducts =
async (req, res) => {

  try {

    const products =
    await Product.find();

    res.status(200).json(
      products
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};


// GET SINGLE PRODUCT

exports.getSingleProduct =
async (req, res) => {

  try {

    const product =
    await Product.findById(

      req.params.id

    );

    if (!product) {

      return res.status(404).json({

        message:
        "Product not found"

      });
    }

    res.status(200).json(
      product
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};


// FILTER PRODUCTS

exports.filterProducts =
async (req, res) => {

  try {

    const category =
    req.query.category;

    const products =
    await Product.find({

      category,

    });

    res.status(200).json(
      products
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};


// SEARCH PRODUCTS

exports.searchProducts =
async (req, res) => {

  try {

    const keyword =
    req.query.keyword;

    const products =
    await Product.find({

      title: {

        $regex: keyword,

        $options: "i",

      },

    });

    res.status(200).json(
      products
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};
exports.getVendorOwnProducts =
async (req, res) => {

  try {

    const products =
    await Product.find({

      vendor:
      req.params.vendorId

    });

    res.status(200).json(
      products
    );

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};