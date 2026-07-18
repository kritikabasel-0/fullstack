//data banaune rule
const mongoose = require("mongoose");
const professionalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);
const professional = mongoose.model("Professional", professionalSchema);
module.exports = professional;
//module.exports = mongoose.model("Professional",professionalSchema);
