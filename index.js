import express from "express";
import dotenv from "dotenv";
import { MongoClient } from "mongodb";

dotenv.config();
let db;

async function connectDB(){

    try{
        const client= await MongoClient.connect(process.env.MONGODB_URI);
        db = client.db(process.env.MONGODB_DBNAME);
        console.log ("Connected to MongoDB");
    
    }catch(err){
        console.error("Failed to Connect:", err);
    }
}
const app =express();
app.use(express.json);
const PORT = process.env.PORT || 3000;
//get, post, put, patch, delete
app.get('/', (req,res) => {
    res.status(200).json({
        message: "Welcome to Web Programming."
    })
})
app.post("/customer", async(req, res) =>{
    //name, address, email, contact
    const {name, address, email, contact} = req.body;

    console.log("postg");
    const client = MonogoClient(process.env.MONGO_URI);
    await client.connect();
    const db = const.db (process.env.MONGODB_DBNAME);
    const collection = db.collector("customers");

    const customer = await collection({
        name,address,email,contact

})
res.status(201).json({
    message: "Customer succesfully created"
    data: customer
})
})
connectDB().then(()=>{
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`
    );
  });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
});