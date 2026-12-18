import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDb from './config/bd.js'
import connectCloudinary from './config/cludynery.js'
import userRouter from './routes/userRouter.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'

// App config

const app = express()
const port = process.env.PORT || 4000
connectCloudinary()

// middleware
app.use(cors({
  origin: [
    "https://ecommerce-1-b0mo.onrender.com",
    "https://fronted-1gmi.onrender.com",
    "https://admin-6ndm.onrender.com",
    "http://localhost:5173",
    "http://localhost:5174"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "token"],
  credentials: false
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// api endpoints

app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)

app.get('/', (req, res) => {
    res.send("API WORKING")
})

app.listen(port, () => {
    console.log(`server started ${port}`)
    connectDb()
})
