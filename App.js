const parent = React.createElement("div", {id :"parent"},
   [React.createElement("div", {id :"child1"},
    [React.createElement("h1", {},"i am H1 tag"),
   React.createElement("h2", {},"i am H2 tag")
]),
  React.createElement("div", {id :"child1"},
    [React.createElement("h1", {},"i am H1 tag"),
   React.createElement("h2", {},"i am H2 tag")
])]);

console.log(parent);
const Root = ReactDOM.createElement(document.getElementById("root"));
Root.render("parent");