import React from "react";
import { useQuery, useMutation } from "@apollo/client";
import { GET_PRODUCTS } from "../graphql/queries.js";
import { DELETE_PRODUCT } from "../graphql/queries.js";

const Products = () => {
  const { loading, error, data, refetch } = useQuery(GET_PRODUCTS);

   const userId = localStorage.getItem('userId');
   console.log(userId);
  
  const [deleteProduct] = useMutation(DELETE_PRODUCT);

  const handleDelete = async (id) => {
    try {
      await deleteProduct({ variables: { id } });
      refetch();
    } catch (err) {
      console.log("Failed to delete products");
    }
  };
  if (loading) {
    return <h2>Loading...</h2>;
  }
  if (error) {
    return <h2>Error:{error.message}</h2>;
  }
  return (
    <div>
      <table cellPadding="8" border="1">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Price </th>
            <th>Category</th>
            <th>Stock</th>
            <th>Admin</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {data.getProducts.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.category}</td>
              <td>{product.stock}</td>
               <td> <button onClick={() => handleDelete(product.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;
