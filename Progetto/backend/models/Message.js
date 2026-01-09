import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  event: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Event", 
    required: true 
  },
  senderId: { type: mongoose.Schema.Types.ObjectId, required: true }, 
  senderName: { type: String, required: true }, 
  senderRole: { type: String, enum: ['user', 'organizer'], required: true },
  content: { type: String, required: true },
}, { timestamps: true });

const Message = mongoose.model("Message", messageSchema);
export default Message;