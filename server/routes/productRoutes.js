const express =
require("express");

const router =
express.Router();

const upload =
require("../middleware/upload");

const productController =
require(
  "../controllers/productController"
);


// TEST

console.log(
  productController
);


// ADD PRODUCT

router.post(

  "/add",

  upload.single("image"),

  productController.addProduct
);


// GET VENDOR PRODUCTS

router.get(

  "/vendor-products",

  productController.getVendorProducts
);


// GET VENDOR OWN PRODUCTS

router.get(

  "/vendor/:vendorId",

  productController.getVendorOwnProducts
);


// DELETE PRODUCT

router.delete(

  "/delete/:id",

  productController.deleteProduct
);


// UPDATE PRODUCT

router.put(

  "/update/:id",

  productController.updateProduct
);


// GET ALL PRODUCTS

router.get(

  "/all",

  productController.getAllProducts
);


// GET SINGLE PRODUCT

router.get(

  "/single/:id",

  productController.getSingleProduct
);


// FILTER PRODUCTS

router.get(

  "/filter",

  productController.filterProducts
);


// SEARCH PRODUCTS

router.get(

  "/search",

  productController.searchProducts
);


module.exports =
router;