import mongoose from "mongoose";

const listingSchema=new mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    description:{
        type:String,
        require:true
    },
    host:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        require:true
    },
    image1:{
        type:String,
        require:true
    },
     image2:{
        type:String,
        require:true
    },
     image3:{
        type:String,
        require:true
    },
    rent:{
        type:Number,
        require:true
    },
    city:{
        type:String,
        require:true
    },
    landMark:{
        type:String,
        require:true
    },
    category:{
        type:String,
        require:true
    },
    isBooked:{
        type:Boolean,
        default:false

    }

},{timestamps:true})

const  Listing =mongoose.model("Listing",listingSchema)
export default Listing