import express from "express";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
// import { buildSchema } from "graphql";
// import { createHandler } from "graphql-http/lib/use/express";
import userSchema from "./schema/userSchema.js";
import userResolver from "./resolver/userResolver.js";
import productResolver from "./resolver/productResolver.js";
import orderResolver from "./resolver/orderResolver.js";
import productSchema from "./schema/productSchema.js";
import orderSchema from "./schema/orderSchema.js";
import sharedSchema from "./schema/queryMutationSchema.js";
import connectDb from "./config/db.js";
import { gql } from "graphql-tag";
import bodyParser from "body-parser";
import http from "http";
import { WebSocketServer } from "ws";
import { useServer } from "graphql-ws/lib/use/ws";
import messageResolver from "./resolver/messageResolver.js";
import messageSchema from "./schema/messageSchema.js";
import { makeExecutableSchema } from "@graphql-tools/schema";
import playgroundModule from "graphql-playground-middleware-express";
import sharedResolver from "./resolver/sharedResolver.js";
import commonSchema from "./schema/commonShema.js";
import hotelUsersSchema from "./schema/hotelUsersSchema.js";
import hotelUserResolver from "./resolver/hotelUserResolver.js";
import jwt from "jsonwebtoken";
const playground = playgroundModule.default;
import dotenv from "dotenv";
import roomSchema from "./schema/roomSchema.js";
import roomResolver from "./resolver/roomResolver.js";
import bookingSchema from "./schema/bookingSchema.js";
import bookingResolver from "./resolver/bookingResolver.js";
dotenv.config();

connectDb();

const SECRET_KEY = process.env.JWT_SECRETKEY;

const combineSchema = `${userSchema}${productSchema}${orderSchema}${sharedSchema}
                      ${messageSchema}${commonSchema}${hotelUsersSchema}${roomSchema}${bookingSchema}`;

const typeDefs = gql`
  ${combineSchema}
`;

//const schema = buildSchema(combineSchema);

const resolvers = {
  Query: {
    ...userResolver.Query,
    ...productResolver.Query,
    ...orderResolver.Query,
    ...messageResolver.Query,
    ...sharedResolver.Query,
    ...hotelUserResolver.Query,
    ...roomResolver.Query,
    
  },
  Mutation: {
    ...userResolver.Mutation,
    ...productResolver.Mutation,
    ...orderResolver.Mutation,
    ...messageResolver.Mutation,
    ...hotelUserResolver.Mutation,
    ...roomResolver.Mutation,
    ...bookingResolver.Mutation
  },
  Subscription: {
    ...messageResolver.Subscription,
  },
  Node: {
    ...sharedResolver.Node,
  },
};

//const rootValue = {...userResolver,...productResolver,};

// app.use("/graphql",createHandler(
//     {
//         schema,
//         rootValue
//     }));

const startServer = async () => {
  const app = express();

  const httpServer = http.createServer(app);

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: process.env.NODE_ENV !== "production",
  });

  await server.start();

  app.use(
    "/graphql",
    cors(),
    bodyParser.json(),
    expressMiddleware(server, {
      context: async ({ req }) => {
        const authHeader = req.headers.authorization || "";
        const token = authHeader.replace("Bearer ", "").trim();

        if (token) {
          const decoded = jwt.verify(token, SECRET_KEY);
          return {
            user: {
              id: decoded.userId,
              role: decoded.role,
            },
          };
        }
        const userId = req.headers["x-user-id"];
        const userRole = req.headers["x-user-role"];

        return {
          user: userId ? { id: userId, role: userRole } : null,
        };
      },
    })
  );

  const wsServer = new WebSocketServer({
    server: httpServer,
    path: "/graphql",
  });

  const schema = makeExecutableSchema({
    typeDefs,
    resolvers,
  });

  useServer(
    {
      schema,
      onConnect: async (ctx) => {
        const clientId = ctx.connectionParams?.clientId;
        console.log(` Client connected: ${clientId}`);
      },
      onDisconnect: async () => {
        console.log(`Disconnected `);
      },
    },
    wsServer
  );
  app.get("/playground", playground({ endpoint: "/graphql" }));

  httpServer.listen(4000, () => {
    console.log("Server is running on port 4001");
  });
};

startServer();
