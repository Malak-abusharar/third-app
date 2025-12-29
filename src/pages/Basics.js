import Header from "../component/Header";
import Footer from "../component/Footer";
import Content from "../component/Content";
import { Helmet } from "react-helmet-async";

export default function Basics() {
  return (
    <div>
      <Helmet>
        <title>Basic Pges</title>
        <meta name="description" content="Basic Pges" />
      </Helmet>
      <Header />
      <Content data="Basic" />
      <Footer />
    </div>
  );
}
