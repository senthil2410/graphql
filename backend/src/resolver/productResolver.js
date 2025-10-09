import Order from "../models/Order.js";
import Product from "../models/Products.js";

const productResolver={
     Query:{
    getProduct:async(_parent,{id})=>
    {
        try{
        const product = await Product.findById(id).populate("adminId");

        if (!product) 
        {
            throw new Error("Product not found");
        }

        return {
            id: product._id.toString(),
            ...product._doc,
            admin: product.adminId,
        };

        } 
        catch (err) {
        throw new Error(`Failed to fetch products: ${err.message}`);
        }
    },

    getProducts:async()=>
    {
        try{
            const products = await Product.find().populate("adminId");

            return products.map((product)=>(
            {
                id: product._id.toString(),
               ...product,
               admin: product.adminId,
            }
            ));
        }
        catch(err)
        {
        throw new Error(`Failed to fetch products: ${err.message}`);
        }
        
    },

    getProductsPagenation:async(_parent,{cursor,limit},{db})=>
    {
        try{
            const cursorId=cursor?{_id:{$gt:cursor}}:{};

            const products=await Product.find(cursorId)
                                      .limit(limit)
                                      .sort({_id:1})

            if(products.length==0)
            {
                return{products:[],nextCursor:null}
            }

            const nextCursor=products[products.length-1]._id.toString();

            return{
                products,
                nextCursor
            }

        }

        catch(err)
        {
            throw new Error(`Failed to fetch products ${err.message}`)

        }
    }
} ,

 Mutation: {
   
    createProduct: async (_parent,{ name, price, category, stock, inActive = true, adminId }) => 
    {
        try {
             const existing = await Product.findOne({ name });
             if (existing) {
                 throw new Error("Product exists");
             }
             const product=new Product(
                {
                    name,
                    price,
                    category,
                    stock,
                    inActive,
                    adminId
                }
             )

             await product.save();

             return{
               id:product._id.toString(),
               ...product._doc,
               admin:adminId
             }
            
           }
        catch(err){
              throw new Error(`Failed to create products: ${err.message}`);
           }
    },

    updateProduct:async (_parent,{id,price,quantity,category,stock,})=>
    {
        try{
            const updateFields={};
            if(price)
            {
            updateFields.price=price;
            }
            if(quantity)
            {
                updateFields.quantity=quantity;
            }
            if(category)
            {
            updateFields.category=category;
            }
            if(stock)
            {
                updateFields.stock=stock
            }
        
            const updatedProduct = await Product.findByIdAndUpdate(id, updateFields, { new: true }).populate("adminId");

            if (!updatedProduct) 
            {
            throw new Error("Product not found");
            }
            return {
            id: updatedProduct._id.toString(),

            ...updatedProduct._doc,
            admin: updatedProduct.adminId,
            }
       }
       catch(err)
       {
          throw new Error(`Failed to update products: ${err.message}`);
           
       }

    },

    deleteProduct:async(_parent,{id},context)=>
    {
        try{
        const user = context.user;
            
         if(!user)
         {
            throw new Error("Unauthorized");
         }
         const product = await Product.findById(id);
         if(!product)
         {
            throw new Error("No products found");
         }
         if (String(product.adminId) !== String(user.id)) 
         {
         throw new Error('Product admin can only delete');
         }
          const deleteProduct=await Product.findByIdAndDelete(id);
          return !!deleteProduct

        }
       catch(err)
       {
        throw new Error(`Failed to delete product: ${err.message}`);
       }

    }
 }      
}

export default productResolver;