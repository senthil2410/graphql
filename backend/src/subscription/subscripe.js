import { createClient } from "graphql-ws";

const client = createClient({
  url: "ws://localhost:4000/graphql",
});

client.subscribe(
  {
    query: `subscription {
      newMessage {
        id
        content
        
      }
    }`,
  },
  {
    next: (data) => {
      console.log("message:", data);
    },
    error: (err) => {
      console.error("error:", err);
    },
    complete: () => {
      console.log(" complete");
    },
  }
);
