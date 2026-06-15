const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please add a name"],
      trim: true,
      maxlength: 50,
    },
    email: {
      type: String,
      required: [true, "Please add an email"],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please add a valid email",
      ],
    },
    password: {
      type: String,
      required: [true, "Please add a password"],
      minlength: 6,
      select: false, // do not return password by default
    },
    role: {
      type: String,
      enum: [
        "guest",
        "customer",
        "seller",
        "sellerTeam",
        "admin",
        "manager",
        "delivery",
        "finance",
        "support",
      ],
      default: "customer",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    avatar: {
      type: String, // profile picture URL
    },
    wallet: {
      type: Number,
      default: 0,
    },
    addresses: [
      {
        label: String,
        address: String,
        city: String,
        state: String,
        zip: String,
        country: String,
      },
    ],
    createdAt: {
      type: Date,
      default: Date.now,
    },
    refreshToken: {
      type: String, // for JWT refresh token
    },
  },
  { timestamps: true }
);

// Encrypt password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Match user entered password to hashed password in DB
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);