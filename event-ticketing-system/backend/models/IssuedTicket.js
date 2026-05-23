const mongoose = require("mongoose");
const crypto = require("crypto");

const IssuedTicketSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },
    orderItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "OrderItem",
      required: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },
    holder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    ticketType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      index: true,
    },
    status: {
      type: String,
      enum: {
        values: ["valid", "used", "cancelled"],
        message: "{VALUE} is not supported",
      },
      default: "valid",
    },
    usedAt: { type: Date },
    usedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

IssuedTicketSchema.statics.generateCode = () =>
  crypto.randomBytes(6).toString("hex").toUpperCase();

module.exports = mongoose.model("IssuedTicket", IssuedTicketSchema);
