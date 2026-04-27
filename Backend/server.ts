import express from "express"
import aiRoute from "./routes/aiRoute.js";
const app = express()


app.use(express.json())
app.use("/ai" , aiRoute)
app.get('/' , (req , res)=>{
    res.send("server work")
})
app.listen(3000, () => {
  console.log("http://localhost:3000");
});