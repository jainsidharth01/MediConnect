import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import adminRouter from "./routes/adminRoute.js";

// app config
const app = express();
const port = process.env.PORT || 4000;

// Ensure DB is connected before starting the server
(async () => {
  try {
    await connectDB();
    await connectCloudinary();

    // middlewares
    app.use(express.json());
    app.use(cors());

    // api endpoints
    app.use("/api/user", userRouter);
    app.use("/api/admin", adminRouter);
    app.use("/api/doctor", doctorRouter);

    app.get("/", (req, res) => {
      res.send("API Working");
    });

    app.listen(port, () => console.log(`Server started on PORT:${port}`));
  } catch (err) {
    console.error("Server startup aborted due to DB connection failure:", err.message);
    process.exit(1);
  }
})();