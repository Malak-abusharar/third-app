import Header from "../component/Header";
import Footer from "../component/Footer";
import Content from "../component/Content";
import { Helmet } from "react-helmet-async";
export default function Frameworks() {
  return (
    <div>
      <Helmet>
        <title>Frameworks Pges</title>
      </Helmet>
      <Header />
      <Content data="Framework" />
      <Footer />
    </div>
  );
}
