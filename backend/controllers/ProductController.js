// funtion for add product
import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'
import productModel from './../models/productModel.js';



const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, subCategory, sizes, bestSeller } = req.body;

    if (!name || !description || !price || !category || !subCategory) {
      return res.status(400).json({ success: false, message: "Please fill all required fields" });
    }

    const images = [
      req.files?.image1?.[0],
      req.files?.image2?.[0],
      req.files?.image3?.[0],
      req.files?.image4?.[0]
    ].filter(Boolean);

    const imageUrls = await Promise.all(
      images.map(async (item) => {
        try {
          const result = await cloudinary.uploader.upload(item.path, { resource_type: "image" })
          return result.secure_url
        } finally {
          fs.unlink(item.path, () => {})
        }
      })
    )

    const productData = {
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      sizes: sizes ? JSON.parse(sizes) : [],
      bestSeller: bestSeller === "true" || bestSeller === true,
      image: imageUrls,
      date: Date.now()
    };

    const product = new productModel(productData);
    await product.save();

    res.json({ success: true, message: "Product added successfully" });

  } catch (error) {
    console.log("ADD PRODUCT ERROR ❌", error);
    res.status(500).json({ success: false, message: "Product add failed" });
  }
};



// function for list Product
const listProduct = async (req, res) => {
  try {
    const products = await productModel.find({})
    res.json({ success: true, products })

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }

}

// function for removing product
const removeProduct = async (req, res) => {
  try {
    const product = await productModel.findByIdAndDelete(req.body.id)
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, message: "Product removed" })
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }

}

// function for single product info
const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body
    const product = await productModel.findById(productId)
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, product })

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });

  }

}

export { listProduct, removeProduct, addProduct, singleProduct }
