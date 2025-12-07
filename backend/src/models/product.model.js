import mongoose, {Schema} from "mongoose"

const productSchema = new Schema ({
    productName: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        minLength: 5,
        maxLength: 50
    },
    stock: {
        type: Number
    },
    price: {
        type: Number,
        required: true
    }
})

export const Product = mongoose.model("Product", productSchema)