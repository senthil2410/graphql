import User from "../models/User.js";
import Product from "../models/Products.js";
import { fromGlobalId, toGlobalId } from "../../utils/globalId.js";

const cache=new Map();

const sharedResolver={
    Query:
    {
        
        node:async(_parent,{id})=>
        {
            const { type, id: mongoId } = fromGlobalId(id);
            const normalizedId = toGlobalId(type, mongoId);
            
            if(cache.has(normalizedId))
            {
                console.log("It is already in cache");
                return cache.get(normalizedId);
            }
             
             let result;

             if (type === 'Product') 
             {
                const product = await Product.findById(mongoId).populate('adminId');
                if (!product) 
                {
                  throw new Error("Product not found");
                }
                    
              result={
                    __typename: 'Product',
                    id: normalizedId,
                    name: product.name,
                    price: product.price,
                    category: product.category,
                    stock: product.stock,
                    inActive: product.inActive,
                    admin:
                    {
                        __typename:'User',
                        id:toGlobalId('User',product.adminId._id.toString()),
                        email:product.adminId.email,
                        name:product.adminId.name
                    }
                
                  }
             }
             else if(type==='User')
             {
                const user=await User.findById(mongoId);
                if(!user)
                {
                    throw new Error("User not Found");
                }

                result={
                    __typename:'User',
                    id:normalizedId,
                    email:user.email,
                    name:user.name,
                    role:user.role
                }


             }
             else{
                throw new Error(`Not Found ${type}`);
             }
             cache.set(normalizedId,result);
             return result;

       }
  },
  Node:
  {
     __resolveType(obj)
     {
        return obj.__typename
     }
  }
}

export default sharedResolver;