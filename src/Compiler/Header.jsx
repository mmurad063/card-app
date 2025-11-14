 import styles from "./Header.module.css";
 import Button from "react-bootstrap/Button";

 function Header(showLogo){
    return(
    <header className={styles.header}> 
   {showLogo ? < img width={50} height={50} src="https://w7.pngwing.com/pngs/79/518/png-transparent-js-react-js-logo-react-react-native-logos-icon-thumbnail.png"/>:
   <p>No Logo</p>}
    <h1>My Application Header</h1>
    <Button variant="warning">Button bootstrap</Button>
    </header>
    )
 }
 export default Header; 