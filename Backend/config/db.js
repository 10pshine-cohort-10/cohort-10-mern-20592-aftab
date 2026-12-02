import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    logger.info(
    //   {
    //     database: "NotesApp",
    //     host: mongoose.connection.host,
    //   },
      "MongoDB connected successfully"
     );

  } catch (error) {
    logger.error(
      { error: error.message },
      "MongoDB connection failed"
    );

    throw error;
  }
};

export default connectDB;
