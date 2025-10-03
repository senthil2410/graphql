import User from "../models/User.js";
import bcrypt from "bcrypt";

const UserResolver={
    
    getUserByEmail:async({email})=>
    {
        try 
        {
        const user = await User.findOne({ email });
        if (!user) 
        {
            throw new Error("Not Found");
        }
        return user;
        } 
        catch (err) {
        throw new Error(`Failed to fetch User: ${err.message}`);
        }
     
    },

    getUsers:async({})=>
    {
        try{
          return await User.find();
        }
        catch(err) {
            throw new Error(`Failed to fetch User: ${err.message}`);
        }
        
    },
    getUser: async ({email,id}) => {

        if (email && id) {
            throw new Error("Provide either id or email")
        }

        if (!email && !id) {
            throw new Error("Should provide either id or email");
        }

        if (email) 
        {
            try{
                 return await User.findOne({ email });
            }
            catch(err) {
                throw new Error(`Failed to fetch User: ${err.message}`);
            }
            
        }

        if (id) 
        {
            try{
               return await User.findById(id);
            }
            catch(err) {
                throw new Error(`Failed to fetch User: ${err.message}`);
            }

        }
    },
   
    createUser:async({email,name,password,role})=>
    {
        try{
        const existingUser = await User.findOne({ email });
        if(existingUser)
        {
            throw new Error("User already exists");
        }
         const hashPassword = await bcrypt.hash(password, 10);

        const user=new User(
            {
                email,
                name,
                password:hashPassword,
                role
            }
        )

        await user.save();

        return{
            id:user._id,
            email:user.email,
            name:user.name, 
            role: user.role,
        }
      }
      catch(err)
      {
        throw new Error(`Failed to create User: ${err.message}`);
      }
    },
    updateUser:async({id,name,password,role})=>
    {
        try{
        const updatedUsers={};
        if(name)
        {
            updatedUsers.name=name
        }
        if(password)
        {
            updatedUsers.password= await bcrypt.hash(password, 10);
        }

        if(role)
        {
            updatedUsers.role=role
        }

        const updatedUser=await User.findByIdAndUpdate(id,updatedUsers,{ new: true });

        if(!updatedUser)
        {
            throw new Error("User Not Found");
        }
        return {
            id: updatedUser._id,
            email: updatedUser.email,
            name: updatedUser.name,
            role: updatedUser.role,
        };
        }  
      catch(err)
      {
        throw new Error(`Failed to Update User: ${err.message}`);
      }

    },
    deleteUser:async({id})=>  
    {
        try{
         const deletedUser = await User.findByIdAndDelete(id);
         return !!deletedUser;
        }
        catch(err)
        {
            throw new Error(`Failed to delete User: ${err.message}`);
        }
    },
  
}

export default UserResolver;