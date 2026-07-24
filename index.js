 import cors from "cors";
import express from "express";
import Product from "./model/Product.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
const app = express();
import dns from "node:dns/promises";
dns.setServers(["1.1.1.1", "8.8.8.8"]);
dotenv.config();
app.use(cors());
app.use(express.json());
async function ConnectDB() {
  try {
    console.log("MongoDB Connecting...");

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Connected");



  } catch (error) {
    console.error("MongoDB Connection Error");
    console.error(error);
  }
}

ConnectDB();
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products" });
  }
});
app.post("/products",async(req,res)=>{
    try{
        const newProductFields = req.body;
        const newProduct= new Product(newProductFields);
        await newProduct.save();
        res.status(201).json(newProduct);
    }catch (error){
        res.status(500).json({message:"Error creating products",error:error});
    }
});
app.delete("/products/:id", async (req, res)=>{
    try{
        const {id} =req.params;
        await Product.findOneAndDelete({id});
        res.status(200).send({ message: "Delete"});
    }catch(error){
        res.status(500).json({ message: "Error deleing product"});
    }
});
app.put("/products/:id",async(req,res)=>{
    try{
        const {id} = req.params;
        const updatedProductFields= req.body;
        const updatedProduct = await Product.findOneAndUpdate(
            {id},
            updatedProductFields,
            {new:true},
        );
        res.json(updatedProduct);
    }catch (error){
        res.status(500).json({message:"Error updating product"});
    }
});



app.listen(5050, () => {
  console.log("Server is running on port 5050");
});
