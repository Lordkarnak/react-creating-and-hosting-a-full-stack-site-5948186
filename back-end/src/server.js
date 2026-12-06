import express from "express";

const articleInfo = [
  { articleName: "learn-node", upvotes: 0 },
  { articleName: "learn-react", upvotes: 0 },
  { articleName: "mongodb", upvotes: 0 },
];

const app = express();

app.use(express.json());

app.get("/hello", function (request, response) {
  response.send("Hello from a GET endpoint!");
});

app.get("/hello/:name", function (request, response) {
  response.send("Hello " + request.params.name);
});

app.post("/hello", function (request, response) {
  response.send("Hello " + request.body.name + " from a POST endpoint!");
});

app.listen(8000, function () {
  console.log("Server is listening on porn 8000");
});
