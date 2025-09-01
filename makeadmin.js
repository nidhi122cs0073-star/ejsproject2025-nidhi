const User = require('./models/User');
const bcrypt = require('bcrypt');
async function make() {
    try{
        let user= await User.findOne({email:'nidhi@yopmail.com'});
        if(user){
            console.log("user updated...");
        }else{
            user=new User();
            user.firstName='nidhi';
            user.lastName='goswami';
            user.email='nidhi@yopmail.com';
        
        
            let encryptredPassword = bcrypt.hashSync('12345', 10);
            user.password = encryptredPassword;
            user.userType='Admin';
             await user.save();
             console.log('User saved sucessfully....');
    }
    }
    catch(err){

    }
}
module.exports= make