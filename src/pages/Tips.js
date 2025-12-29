import Header from "../component/Header";
import Footer from "../component/Footer";
import Content from "../component/Content";
import { Helmet } from "react-helmet-async";
export default function Tips() {
  return (
    <div>
      <Helmet>
        <title>Tips Pges</title>
      </Helmet>
      <Header />
      <Content data="Tips" />
      <Footer />
    </div>
  );
}
