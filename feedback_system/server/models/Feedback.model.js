import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,  
    },
    Driver:{
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,          
    },

    comment: {
      type: String,
      trim: true,
      maxlength: 500,  
    },

    rideQuality: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },

    drivingBehavior: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },

    cleanliness: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },

    onTime: {
      type: Number,
      min: 1,
      max: 5,
      default: null,
    },
    autoTextScore:{
      type: Number,
      default: null
    }
  },
  { timestamps: true }
);

const Feedback = mongoose.model("Feedback", feedbackSchema);

export default Feedback;
