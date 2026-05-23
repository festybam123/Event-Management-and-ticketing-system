const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },
    paymentReference: {
      type: String,
      required: true,
      unique: true,
    },
    provider: {
      type: String,
      default: "paystack",
    },
    amount: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    status: {
      type: String,
      enum: {
        values: ["pending", "successful", "failed"],
        message: "{VALUE} is not supported.",
      },
      default: "pending",
    },
    paidAt: {
      type: Date,
    },
    providerData: {
      type: mongoose.Schema.Types.Mixed,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Payment", PaymentSchema);
