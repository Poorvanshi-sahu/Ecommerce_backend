const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: 2,
        maxlength: 30,
        required: true,
        trim: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        lowercase: true,
        index: true
    },
    password: {
        type: String,
        required: true,
        minlength: 5,
        select: false
    },
    phone: {
        type: String,
        trim: true
    },
    role: {
        type: String,
        enum: ["user", "seller", "admin"],
        default: "user"
    }
},
    {
        timestamps: true,
        versionKey: false
    }
)

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next();
    }

    const salt = bcrypt.genSalt(10);
    await bcrypt.hash(this.password, salt);

    next();
})

userSchema.methods.isPasswordMatch = async function (userPassword) {
    return await bcrypt.compare(userPassword, this.password)
}

module.exports = mongoose.model("user", userSchema);