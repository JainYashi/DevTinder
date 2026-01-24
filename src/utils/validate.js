const validator=require('validator');

const validateSignupData = (req)=>{
    const {firstName,lastName,emailId,password}=req.body;
    if(!firstName || !lastName || !emailId || !password){
        throw new Error("Missing required fields");
    }
    else if(firstName.length<4 || firstName.length>50){
        throw new Error("First name must be between 4 and 50 characters");
    }
    else if(!validator.isEmail(emailId)){
        throw new Error("Invalid email format");
    }
    else if(!validator.isStrongPassword(password)){
        throw new Error("Password is not strong enough");
    }
}
const validateProfileEditData=(req)=>{
    const allowedEdits=["firstName","lastName","age","gender","photoUrl","about","skills"];
    const isAllowedEdit=Object.keys(req.body).every(key=>allowedEdits.includes(key));
    if(!isAllowedEdit){
        return false;
    }
    else if(req.body.photoUrl && !validator.isURL(req.body.photoUrl)){
        return false;
    }
    return isAllowedEdit

}
module.exports={validateSignupData,validateProfileEditData,} ;