import mongoose from "mongoose";

const uri = "YOUR CONNECTION STRING";

console.log("Connecting...");

try {
  await mongoose.connect(uri);
  console.log("Connected");
} catch (err) {
  console.log(err);
}
