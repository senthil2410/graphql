import HotelUser from "../models/HotelUsers.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import dotenv from "dotenv"
dotenv.config()

const SECRET_KEY=process.env.JWT_SECRETKEY;

const hotelUserResolver = {

    Mutation:
    {
        registerUser: async (_parent, { input })=>
        {
           const { email, name, password, role = 'guest' } = input;

            if(!email||!name||!password)
            {
            throw new error("Inavlid Inputs")
            }

            const existingUser = await HotelUser.findOne({ email });

             if (existingUser) 
             {
                throw new Error("User already exists");

             } 
             const hashedPassword = await bcrypt.hash(password, 10);

              const User = new HotelUser({
                    email,
                    name,
                    password: hashedPassword,
                    role,
            });

            await User.save();

            const token=jwt.sign({ userId: User._id, role: User.role },SECRET_KEY,{expiresIn:"1h"});
            return{ token, user:User}
        },
        

        login:async(_parent, { input })=>
        {
            const { email, password } = input;

            if(!email||!password)
            {
            throw new error("Invalid Inputs")
            }
            const user = await HotelUser.findOne({ email });
            
            if(!user)
            {
                throw new Error("User not Found");
            }
           const validPasword=await bcrypt.compare(password, user.password);

           if(!validPasword)
           {
            throw new Error("Invalid Password");
           }

           const token=jwt.sign({ userId: user._id, role: user.role },SECRET_KEY,{expiresIn:"1h"});

           return{ token, user:user}

        }
        

    },

    Query:
    {
        getHotelUsers:async(_parent,{offset,limit})=>
        {
            try{
                return await HotelUser.find().skip(offset).limit(limit)
            }
            catch(err)
            {
                 throw new Error(`Failed to get the Users ${err.message}`);
            }
        },

        getHotelUser:async(_parent,{id})=>
        {
            try
            {
                return await HotelUser.findOne({_id:id});
            }
            catch(err)
            {
                throw new Error(`Failed to get Users ${err.message}`);
            }
        }
    }

}
export default hotelUserResolver;