import express from "express";
import cors from "cors";
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4'; 
// import { buildSchema } from "graphql";
// import { createHandler } from "graphql-http/lib/use/express";
import userSchema from "./schema/userSchema.js";
import userResolver from "./resolver/userResolver.js";
import productResolver from "./resolver/productResolver.js";
import orderResolver from "./resolver/orderResolver.js";
import productSchema from "./schema/productSchema.js";
import orderSchema from "./schema/orderSchema.js";
import sharedSchema from "./schema/queryMutationSchema.js"
import connectDb from "./config/db.js";
import { gql } from 'graphql-tag';
import bodyParser from "body-parser";

connectDb();

const combineSchema =`${userSchema}${productSchema}${orderSchema}${sharedSchema}`;

const typeDefs = gql`${combineSchema}`;

//const schema = buildSchema(combineSchema);

const resolvers={
    Query:{
       ...userResolver.Query,
       ...productResolver.Query,
       ...orderResolver.Query
    },
    Mutation:{
        ...userResolver.Mutation,
        ...productResolver.Mutation,
        ...orderResolver.Mutation
        
    }
}

//const rootValue = {...userResolver,...productResolver,};

// app.use("/graphql",createHandler(
//     {
//         schema,
//         rootValue
//     }));

const startServer=async()=>
{
    const app=express();

    const server=new ApolloServer(
        {
            typeDefs,
            resolvers
        }
    );

    await server.start();

  app.use( '/graphql', cors(), bodyParser.json(),expressMiddleware(server));
    app.listen(4000,()=>
    {
    console.log("Server is running on port 4000");
    })
    
}

startServer();


