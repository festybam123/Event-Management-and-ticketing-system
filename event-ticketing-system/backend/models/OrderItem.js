const mongoose = require("mongoose");

const OrderItemSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: [true, "please provide the order id"],
    },
    ticket: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
      required: [true, "please provide the ticket id"],
    },
    quantity: {
      type: Number,
      default: 1,
      min: [1, "Quantity must be at least 1"],
    },
    unitPrice: {
      type: mongoose.Schema.Types.Decimal128,
      required: [true, "please provide a price for item"],
    },
    subTotal: {
      type: Number,
      required: [true, "please provide a subtotal for order item"],
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("OrderItem", OrderItemSchema);
