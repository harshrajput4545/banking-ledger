const mongoose=require('mongoose');
const bcrypt=require('bcryptjs');
const userSchema=new mongoose.Schema({
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"email already exists"],
        trim:true,
        lowercase:true,
         match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please fill a valid email address"]
    },
    name:
{
    type:String,
    required:[true,"name is required"],
    trim:true
}
,
password:{
    type:String,
    required:[true,"password is required"],
    minlength:[6,"password must be at least 6 characters long"],
    select:false}
},{
    timestamps:true
})
userSchema.pre('save',async function(next){
    if(!this.isModified('password')){
        return next();
    }
    const hash=await bcrypt.hash(this.password,10);
    this.password=hash;
    next();
}); 
userSchema.methods.comparePassword=async function(password){
    return await bcrypt.compare(password,this.password);
};
const User=mongoose.model('User',userSchema);
module.exports=User;  

