import Feedback from "../models/Feedback.model.js";
import User from "../models/User.model.js";
function predictRatingFromText(comment) {
  if (!comment || comment.trim() === "") return 3;

  const text = comment.toLowerCase();

  const positiveWords = [
    "good", "great", "excellent", "amazing", "friendly", "polite", "helpful",
    "clean", "comfortable", "smooth", "perfect", "nice", "fast", "on time",
    "professional", "best"
  ];

  const negativeWords = [
    "bad", "rude", "angry", "unprofessional", "late", "dirty", "slow",
    "worst", "rough", "unsafe", "careless", "annoying", "smell", "disgusting"
  ];

  let score = 3;

  positiveWords.forEach(word => {
    if (text.includes(word)) score += 0.5;
  });

  negativeWords.forEach(word => {
    if (text.includes(word)) score -= 0.7;
  });

  if (score > 5) score = 5;
  if (score < 1) score = 1;

  return Math.round(score * 10) / 10;
}
async function updateDriverScore(driverId) {
  const feedbacks = await Feedback.find({ Driver: driverId });

  if (feedbacks.length === 0) return;

  let total = 0;

  feedbacks.forEach(fb => {
    const textScore = fb.autoTextScore || fb.rating;
    const combined = (fb.rating + textScore) / 2;    
    const normalized = (combined / 5) * 100;         
    total += normalized;
  });

  const finalScore = total / feedbacks.length;

  await User.findByIdAndUpdate(driverId, {
    $set: { score: Math.round(finalScore) },
    $inc: { count: 1 }
  });
  
}
export async function createFeedback(req, res) {
  try {
    const userId = req.user._id;

    const {
      rating,
      comment,
      rideQuality,
      drivingBehavior,
      cleanliness,
      onTime,
      driver
    } = req.body;

    if (!rating) {
      return res.status(400).json({ message: "Rating is required" });
    }
    const autoTextScore = predictRatingFromText(comment);
    const feedback = await Feedback.create({
      user: userId,
      Driver: driver,
      rating,
      autoTextScore,
      comment,
      rideQuality,
      drivingBehavior,
      cleanliness,
      onTime
    });
    await updateDriverScore(driver);

    res.status(201).json({
      message: "Feedback created successfully",
      feedback
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error creating feedback", error });
  }
}
export async function getDrivers(req, res) {
  try {
    const drivers = await User.find({ role: "Driver" }).select("-password");
    res.status(200).json({ drivers });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching drivers", error });
  }
}
export async function getFeedbacks(req,res) {
  try {
    const feedbacks = await Feedback.find().populate("Driver", "name email score");;
    res.status(200).json({ feedbacks });
  } catch (error) {
    console.log(error);
    res.status(500).json({msg:"server error",error});
  }
}