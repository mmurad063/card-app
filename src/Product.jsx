import ProductCard from "./Components/Productcard/ProductCard.jsx";


function sayHello(){
  console.log("Hello form product Component");
}


export function Product (props) {
   
  console.log("props",props);
 

  const workingText=props.isWorking ? "is working" :"is not working";
  const renderListItems = props.list.map((item,index) => (
  <li key={index}> Item:{item}</li>
));

    return(
    <div style={{padding:"20px",border:"1px solid red"}}>
        <h2>Product Component: {props.name}</h2>
        
        <p>This is the Product Component.:{workingText}</p>
        <p>Age:{props.age}</p>
        <p>Person:{props.myPerson.name},Age:{props.myPerson.age},Job:{props.myPerson.job}</p>
        <h3>List of Items :</h3>
        <ul>{renderListItems}

        </ul>
        <button onclick={sayHello}> Click me </button>
               
        <button onClick={props.sayUserAlert}> Show Alert from Parent </button>
        {props.children}

        
    </div>
    )
}
//export default  Product