import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  try {
    console.log(process.env.MONGODB_URI);

    await mongoose.connect("mongodb+srv://omar:5Fb5LiNDERWKyqZk@cluster1.mursdpq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1", 
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

