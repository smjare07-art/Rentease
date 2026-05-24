const Cart =
require("../models/Cart");


// ADD TO CART

exports.addToCart =
async (req, res) => {

  try {

    const {

      user,

      product,

      quantity,

    } = req.body;


    // CHECK EXISTING ITEM

    const existingItem =
    await Cart.findOne({

      user,

      product,

    });


    // IF EXISTS

    if (existingItem) {

      existingItem.quantity +=
      quantity;

      await existingItem.save();

      return res.status(200).json({

        message:
        "Cart Updated",

        cart: existingItem,

      });
    }


    // CREATE NEW ITEM

    const cart =
    await Cart.create({

      user,

      product,

      quantity,

    });

    res.status(201).json({

      message:
      "Added To Cart",

      cart,

    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message

    });

  }
};
// GET CART

exports.getCart =
async (req, res) => {

  try {

    const cartItems =
    await Cart.find({
      user:req.params.userId
    }).populate("product");

    res.status(200).json(
      cartItems
    );

  }

  catch (error) {

    res.status(500).json({
      message:error.message
    });

  }
};


// REMOVE CART ITEM

exports.removeCartItem =
async (req, res) => {

  try {

    await Cart.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message:"Item Removed"
    });

  }

  catch (error) {

    res.status(500).json({
      message:error.message
    });

  }
};
exports.clearCart =
async (req,res)=>{

  try {

    await Cart.deleteMany({

      user:req.params.userId
    });

    res.status(200).json({

      message:"Cart Cleared"
    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message
    });

  }
};
exports.updateCartQuantity =
async (req,res)=>{

  try {

    const {

      quantity

    } = req.body;


    const updatedCart =

    await Cart.findByIdAndUpdate(

      req.params.id,

      {

        quantity
      },

      {

        new:true
      }
    );

    res.status(200).json({

      message:
      "Cart Updated",

      updatedCart,

    });

  }

  catch (error) {

    res.status(500).json({

      message:error.message
    });

  }
};