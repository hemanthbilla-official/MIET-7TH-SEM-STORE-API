require("dotenv").config()
const express = require("express")
const cors = require("cors")
const connectDatabase = require('./config/database')
const productRoutes = require('./routes/product.route')
const authRoutes = require('./routes/auth.route')
const PORT = 3000
const app = express()
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use(express.json())
app.use('/api/products', productRoutes)
app.use('/api/auth', authRoutes)

async function startServer() {
    await connectDatabase();
    app.listen(PORT, (err) => {
        if (err) {
            console.log(err);
            return
        }
        console.log(`Server started at http://localhost:${PORT}`)
    })
}
startServer()