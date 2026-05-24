const express =
require("express");

const router =
express.Router();

const {

  addToCart,

  getCart,

  removeCartItem,

  clearCart,
  updateCartQuantity,

} = require(

  "../controllers/cartController"
);


// ADD TO CART

router.post(

  "/add",

  addToCart
);


// GET CART

router.get(

  "/:userId",

  getCart
);


// REMOVE ITEM

router.delete(

  "/remove/:id",

  removeCartItem
);


// CLEAR CART

router.delete(

  "/clear/:userId",

  clearCart
);
router.put(

  "/update/:id",

  updateCartQuantity
);

module.exports =
router;