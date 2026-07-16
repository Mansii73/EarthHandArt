const { model, Schema, models } = require("../connection");

const productSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },
    image: {
      type: [String],
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      enum: [
        "Utensils",
        "Pots",
        "Sculptures",
        "Decor",
        "Planters",
        "Toys",
        "Tiles",
        "Others",
      ],
      required: true,
      trim: true,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
      set: (val) => Math.round(val * 10) / 10,
    },
  },
  { timestamps: true }
);

module.exports = models.products || model("products", productSchema);
