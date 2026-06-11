const express =
require("express");

const cors =
require("cors");

const connectDB =
require("./config/db");

const userRoutes =
require("./routes/userRoutes");

const productRoutes =
require("./routes/productRoutes");

const orderRoutes =
require("./routes/orderRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use(
"/api/users",
userRoutes
);

app.use(
"/api/products",
productRoutes
);

app.use(
"/api/orders",
orderRoutes
);

app.get("/",(req,res)=>{

res.send(
"E-Commerce API Running"
);

});

const PORT = 5000;

app.listen(PORT,()=>{

console.log(
`Server Running on Port ${PORT}`
);

});