const { model, Schema } = require("mongoose");

const UserSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 40,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    balance: {
      type: Number,
      default: 100000,
      min: 0,
    },
  },
  { timestamps: true }
);

const UserModel = model("User", UserSchema);

module.exports = { UserModel };
