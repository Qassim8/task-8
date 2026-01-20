import { BrowserRouter, Route, Routes } from "react-router";
import Shop from "../pages/Shop";
import ProductDetails from "../pages/ProductDetails";
import Login from "../pages/Auth/Login";
import MainLayout from "../pages/MainLayout";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Shop />} />
          <Route path=":productId" element={<ProductDetails />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<h1>Page not found | 404</h1>} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
