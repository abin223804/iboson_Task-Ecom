import mongoose from 'mongoose'

const purchaseSchema =new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
    productId:{type:mongoose.Schema.Types.ObjectId,ref:'Product',required:true},
    quantity:{type:Number,required:true},
    purchaseDate:{type:Date,default:Date.now}
});

export default mongoose.model('Purchase',purchaseSchema);