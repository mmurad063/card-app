 import {Container} from "react-bootstrap"
 import {Footer} from "../../Compiler/Footer"
 import {Header} from "../../Compiler/Header"
import { MovieSection } from "../../Compiler/MovieSection";
export default function Home () {
  return (
    <>
      <Header />

      <Container>
       <MovieSection/>
      </Container>

      <Footer />
    </>
  );
}