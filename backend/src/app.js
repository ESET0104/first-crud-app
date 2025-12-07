import express from "express"
import userRouter from "./routes/user.route.js";
import productRouter from "./routes/product.route.js";
import cors from "cors"

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());

app.use("/api/users", userRouter);
app.use("/api/products", productRouter)



export default app;