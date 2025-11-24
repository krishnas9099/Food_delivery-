import express from "express"
import cors from "cors"
import { connect } from "mongoose"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"


const app = express()
const port = 4000

app.use (express.json())
app.use(cors())

//db connection

connectDB();

//api endpoint

app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))


app.get("/",(req , res)=>{
    res.send("API working")

})

app.listen(port,()=>{
console.log(`Server started on http://localhost:${port}`)

})
//mongodb+srv://imkrishna9099_db_user:<db_password>@cluster0.4djzv9l.mongodb.net/?//