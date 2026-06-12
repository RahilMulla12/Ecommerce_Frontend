import ProductList from "./components/ProductList";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductDetail from "./pages/ProductDetails";
import Navbar from "./components/Navbar";
import CartPage from "./pages/CartPage";   
import Checkoutpages from "./pages/Checkoutpages";
import PrivateRouter from "./components/privateRouter";
import Login from "./pages/login";
import Signup from "./pages/signup";


function App() {
    return (
       <Router>
           <Navbar />
           <Routes>
               <Route path="/" element={<ProductList />} />
               <Route path="/product/:id" element={<ProductDetail />} />
               <Route path="/cart" element={<CartPage />} /> 
               <Route element={<PrivateRouter/>}>
               <Route path="/checkout" element={<Checkoutpages />} />
               </Route>
               
               <Route path="/login"element={<Login/>}/>
               <Route path="/register"element={<Signup/>}/>

           </Routes>
       </Router>
    );
}
export default App;