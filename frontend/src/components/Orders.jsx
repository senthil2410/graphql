import React from 'react'
import { useQuery } from '@apollo/client'
import { GET_ORDERS } from '../graphql/queries'

const Orders = () => {

    const{error,loading,data}=useQuery(GET_ORDERS);

   if(error)
   {
    return <h2>Error:{error.message}</h2>
   }

   if(loading)
   {
    return <h2>Loading...</h2>
   }

  return (
    <div>
       <h1>Orders</h1>
         
         {data.getOrders.map((order) => (
          <ul key={order.id}>
            <li>Order ID {order.id}</li>
            <li>Customer ID {order.customer.id}</li>
            <li>CustomerName: {order.customer.name}</li>
            <li>Item</li>
            <ul>
              {order.items.map((item, index) => (
                <li key={index}>
                  Product ID{item.productId.id}, Name: {item.productId.name}, Quantity: {item.quantity}
                </li>
              ))}
            </ul>
            <li>Price {order.price}</li>
            <hr/>
            </ul>
         ))}
         
    </div>
  )
}

export default Orders;
