import mongoose from "mongoose";

const caseSchema = new mongoose.Schema({
  customer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer"
  },
  assigned_to: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  priority: String,
  status: String
}, { timestamps: true });

const Case = mongoose.model("Case", caseSchema);

export default Case;