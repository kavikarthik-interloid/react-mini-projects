
// import {createElement} from "react"
import { createRoot } from "react-dom/client"
// import Component from "./component-creation.jsx"
import App from "./App.jsx"



// //1. creating an root element 
// const root  = createRoot(document.getElementById("root"));

// //2. rendering the markup in the root
// root.render(<h1> Welcome, react!</h1>)


/// we can also render the createroot and render in same line

// createRoot(document.querySelector("#root")).render(
//     // <ul>
//     //     <li> Trying to Work on react </li>
//     //     <li> React is an popular library </li>
//     //     <li> we can use the react by components</li>
//     // </ul>

//     createElement("h1", null, "created an new element!")

//     //Creates an New element by using the createElement
//     //(h1 is the tag, null is the key, "props: child content of h1 tag")



///// in the below code tells about creating an variable an store the new element and store it inside of that/////
// const reactElement = createElement("h1", null, "create an react Element!")

// createRoot(document.querySelector("#root")).render(
//  reactElement
// )

////// we can also add the span inside the new h1 by the below code ////
// const reactElement = createElement("h1", null, createElement("span", null, "span is inside the h1 "), "react Element")

// createRoot(document.querySelector("#root")).render(
//  reactElement
// )


///// we can aslo directly write the markup code for the inside varaiable ////
// const reactElement = <h1> React is an Library </h1>

// createRoot(document.querySelector("#root")).render(
//  reactElement
// )

////// creating the new component and imported /////
// createRoot(document.querySelector("#root")).render(
//     <Component/>
// )

///// Creating an Custom Component

const root = createRoot(document.getElementById("root"));

root.render(<App />)
