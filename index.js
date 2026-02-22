console.log("we are in rught fie");

const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

console.log("we are in rught fie");

const packageDefinition = protoLoader.loadSync("todo.proto", {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
console.log("we are in rught fie");

const todosProto = grpc.loadPackageDefinition(packageDefinition);
console.log("we are in rught fie");

var todoService = todosProto.TodoService;

console.log("we are in rught fie");

const client = new todoService(
  "localhost:5501",
  grpc.credentials.createInsecure(),
);
console.log("we are in rught fie");

//  console.log(client);

client.ListTodos({}, (err, todos) => {
  console.log("client se call");
  if (!err) {
    console.log(todos);
    client.createTodo(
      { id: 3, name: "jai shree sham", content: "Thanks Universe" },
      (err, todo) => {
        if (!err) {
          console.log("created a new todo");
          client.ListTodos({}, (err, todos) => {
            if (!err)
              console.log(
                "after inserting todo, here is newly updated todos ",
                todos,
              );
          });
        } else {
          console.log(err);
        }
      },
    );
  }
  console.log("client se phir call", todos);
});
