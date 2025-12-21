import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PostList from "./pages/PostList";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import PostDetail from "./pages/PostDetail";
import BasketList from "./pages/BasketList";
import BasketDetail from "./pages/BasketDetail";
import CreateOrder from "./pages/CreateOrder";
import UpdateOrder from "./pages/UpdateOrder";
import OrderList from "./pages/OrderList";
import Layout from "./layout/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { AuthProvider } from "./context/AuthContext";


export default function App() {
  return (
    <AuthProvider>
      <Routes>

        <Route path="/" element={<Layout />} >

          <Route index element={<Home />} />
          <Route path="/shop" element={<PostList />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/basket" element={<BasketList />} />
          <Route path="/basket/:id" element={<BasketDetail />} />
          <Route path="/create-order" element={<CreateOrder />} />
          <Route path="/orders" element={<OrderList />} />
          <Route path="/update-order/:id" element={<UpdateOrder />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

        </Route>


      </Routes>
    </AuthProvider>
  );
}