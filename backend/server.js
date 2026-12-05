import express from "express";
import mongoose from "mongoose";
import cors from "cors"

const app = express();
const port = 6969;

app.use(cors())
app.use(express.json())


mongoose.connect("mongodb+srv://stefanpopa833_db_user:gfk5o6UzaEZ6iBAi@ws.qnqal03.mongodb.net/")

const userSchema = new mongoose.Schema({
    name: String,
    parola: String,
    telephone: String,
})

const userModel = new  mongoose.model('users', userSchema)

app.post("/user-post",async (req,res) => {

        console.log(req.body);
        userModel.create({
            name: req.body.name,
            parola: req.body.parola
        })

        res.status(200).send()
})

app.listen(port, () =>{
    console.log("Viata de caine");
})