import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import Navbar from './pages/js/navbar';
import SignUp from './pages/js/signup';
import BirthdayCakes from './pages/js/birthdaycake';
import ShopContact from './pages/js/contact';
import CustomizeCake from './pages/js/register';
import FactoryIntroPage from './pages/js/homepage';
import Footer from './pages/js/footer';
import Login from './pages/js/login';
import AdminIntroPage from './pages/js/admin_dash';
import AdminProductEntry from './pages/js/product_entry';
import AllProductsByCategory from './pages/js/products';
import FactorycataPage from './pages/js/factories';
import AdminAddFactory from './pages/js/fac_entry';
import ProductDetail from './pages/js/product_detail';
import ChatBot from './pages/js/chatbot';
import AboutUs from './pages/js/about_us';
function App() {

  return (
    <div className="App">
       <Router>

        
        
      <Routes>
                  <Route path="/" element={<SignUp />} />                 {/* ✅ Home (first page) */}

           {<Route path="/birthdaycake" element={<BirthdayCakes />} />
            
          }



   {<Route path="/about_us" element={<AboutUs />} />
            
          }


 {<Route path="/chatbot" element={<ChatBot />} />
            
          }



<Route path="/product/:id" element={<ProductDetail />} />



           {<Route path="/factories" element={<FactorycataPage />} />
            
          }



            {<Route path="/fac_entry" element={<AdminAddFactory />} />
            
          }


            {<Route path="/product_entry" element={<AdminProductEntry />} />
            
          }

   {<Route path="/products" element={<AllProductsByCategory />} />
            
          }


             {<Route path="/login" element={<Login />} />
            
          }


           {<Route path="/admin_dash" element={<AdminIntroPage />} />
            
          }

            {<Route path="/signup" element={<SignUp />} />
            
          }

            {<Route path="/homepage" element={<FactoryIntroPage />} />
            
          }


           {<Route path="/register" element={<CustomizeCake />} />
            
          }
           {<Route path="/contact" element={<ShopContact />} />
           
            
          }
           {<Route path="/Footer" element={<Navbar />} />
            
          }
                </Routes>
    </Router>
    </div>
  );
}
export default App;
