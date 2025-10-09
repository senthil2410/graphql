import Order from "../models/Order.js";
import User from "../models/User.js";
import Product from "../models/Products.js";


const orderResolver={
    Query :{
        getOrder:async (_parent,{id})=>
        {
            try{
              return await Order.findById(id).populate('customer').populate('items.productId');
            }
            catch(err)
            {
                throw new Error('Order not found');
            }
        }
    ,

        getOrders:async()=>
        {
            try{
                 return await Order.find().populate('customer').populate('items.productId');
            }
            catch(err)
            {
                throw new Error('Failed to fetch orders');
            }
       
        },

        getOrdersPagenation:async(_parent,{offSet,limit})=>
        {
            try{
               return await Order.find().skip(offSet).limit(limit).populate('customer').populate('items.productId');
           
            }
            catch(err)
            {
               throw new Error("Failed to fetch orders")
            }
           
        }

    },
    Mutation:
    {
        createOrder:async(_parent,{input})=>
        {
            const { customerId, items } = input;

            const user=await User.findById(customerId);

            if(!user)
            {
                throw new Error("User Not Found");
            }

            let totalPrice = 0;

             for (const item of items)
             {
                const product = await Product.findById(item.productId);
                if(!product)
                {
                    throw new Error('Product not Found');
                }

                if(product.stock<item.quantity)
                {
                      throw new Error(`InSuffient stocks for the product ${product.name} `);
                }
                 
                totalPrice += product.price * item.quantity;

                await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -item.quantity } });

             }

             const newOrder=new Order(
                {
                    customer:customerId,
                    items: items.map(item => ({
                    productId: item.productId,
                    name: item.name,
                    quantity: item.quantity,
                    })),
                    price: totalPrice,

                }
             )

             const savedOrder = await newOrder.save();
             await savedOrder.populate('customer');
             await savedOrder.populate('items.productId');

             return savedOrder;

            
        },

        updateOrder: async (_parent, { orderId, items }) => {

            const order = await Order.findById(orderId);
            if (!order) 
            {
             throw new Error("Order not found");
            }
            let totalPrice = 0;

            const updatedItems = [];

            for (const item of items)
            {
                const product = await Product.findById(item.productId);

                if(!product)
                {
                    throw new Error(`Product not found ${item.productId}`);
                }

                if (product.stock < item.quantity)
                {
                    throw new Error(`Insufficent stock for product ${product.name}`);
                }

                totalPrice += product.price * item.quantity;
                
                await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -item.quantity } });

                updatedItems.push({
                    productId: item.productId,
                    name: product.name,
                    quantity: item.quantity,
                    price: product.price,
                  })

            }
            order.items = updatedItems;
            order.price = totalPrice;

            const savedOrder = await order.save();

            await savedOrder.populate("customer");
            await savedOrder.populate("items.productId");

            return savedOrder;

            }

        },
        deleteOrder: async (_parent, { orderId }) => 
        {
         
            const order = await Order.findById(orderId);
            if (!order)
            {
                return false;

            }

            const result= await Order.findByIdAndDelete(orderId);
            return !!result;
  
        }
    }
    
export default orderResolver;