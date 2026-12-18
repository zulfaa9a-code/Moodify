require("dotenv").config()
const express=require("express")
const cors = require("cors")

const app= express();
app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))


//ROutes
const songRoutes = require("./routes/song.routes")
app.use("/songs",songRoutes)

const path = require("path");
const publicDir =path.join(__dirname, 'public')
app.use(express.static(publicDir))

app.get("*name", (_req, res)=> {
    res.sendFile(path.join(publicDir , 'index.html'))
})


module.exports= app