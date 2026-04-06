import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import 'bootstrap/dist/css/bootstrap.min.css';

// --- DATA---
const products = [
  { id: 1, name: "iPhone 15 Pro", category: "إلكترونيات", governorate: "القاهرة", store: "أبل ستور", img: "https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=400", price: 55000 },
  { id: 2, name: "MacBook Air M2", category: "إلكترونيات", governorate: "الجيزة", store: "تك وورلد", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6yNHszYY4iZuzpkQtBFia1s7JbfjlmI31Kw&s", price: 48000 },
  { id: 3, name: "Sony WH-1000XM5", category: "إلكترونيات", governorate: "الإسكندرية", store: "عالم الصوتيات", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=400", price: 15000 },
  { id: 4, name: "بيتزا إيطالي فاخرة", category: "مأكولات", governorate: "القاهرة", store: "مايسترو بيتزا", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400", price: 250 },
  { id: 5, name: "برجر كلاسيك دبل", category: "مأكولات", governorate: "المنصورة", store: "برجر فاكتوري", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400", price: 180 },
  { id: 6, name: "سوشي ميكس 24 قطعة", category: "مأكولات", governorate: "بورسعيد", store: "أوشي سوشي", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=400", price: 450 },
  { id: 7, name: "قميص كتان صيفي", category: "ملابس", governorate: "طنطا", store: "مودرن فاشن", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=400", price: 650 },
  { id: 8, name: "حذاء رياضي نايكي", category: "ملابس", governorate: "القاهرة", store: "سبورتس دايركت", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400", price: 3200 },
];

const categories = ["الكل", "إلكترونيات", "مأكولات", "ملابس"];

//  Hero ---
const Hero = ({ dark }) => (
  <div className="py-5 mb-5 position-relative overflow-hidden" 
    style={{ 
      background: dark ? 'linear-gradient(135deg, #1a1d20 0%, #2b3035 100%)' : 'linear-gradient(135deg, #007bff 0%, #6610f2 100%)',
      color: 'white', borderRadius: '0 0 50px 50px' 
    }}>
    <div className="container py-5 text-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 className="display-3 fw-bold mb-3">عالم من الاختيارات بين يديك 🌟</h1>
        <p className="lead mb-4 opacity-75 fs-4">تسوق أحدث الصيحات والتقنيات والمأكولات في مكان واحد وبأفضل الأسعار.</p>
        <div className="d-flex justify-content-center gap-3">
          <a href="#products" className="btn btn-light btn-lg rounded-pill px-5 fw-bold shadow">ابدأ التسوق</a>
          <a href="#contact" className="btn btn-outline-light btn-lg rounded-pill px-5">تواصل معنا</a>
        </div>
      </motion.div>
    </div>
  </div>
);

// ---Contact Us ---
const ContactUs = ({ dark }) => (
  <section id="contact" className="py-5 mt-5">
    <div className="container">
      <div className={`row g-0 shadow-lg rounded-4 overflow-hidden ${dark ? "bg-secondary text-white" : "bg-white text-dark"}`}>
        <div className="col-lg-5 bg-primary p-5 text-white d-flex flex-column justify-content-center">
          <h2 className="fw-bold mb-4">معلومات التواصل</h2>
          <div className="mb-3">📍 السويس شارع النيل</div>
          <div className="mb-3">📞 19000</div>
          <div>📧 support@shoppro.com</div>
        </div>
        <div className="col-lg-7 p-5">
          <h2 className="fw-bold mb-4">أرسل لنا رسالة</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="text" className={`form-control mb-3 py-3 ${dark ? "bg-dark text-white border-0" : ""}`} placeholder="الاسم" />
            <input type="email" className={`form-control mb-3 py-3 ${dark ? "bg-dark text-white border-0" : ""}`} placeholder="البريد الإلكتروني" />
            <textarea className={`form-control mb-3 ${dark ? "bg-dark text-white border-0" : ""}`} rows="4" placeholder="كيف يمكننا مساعدتك؟"></textarea>
            <button className="btn btn-primary w-100 py-3 rounded-pill fw-bold">إرسال الرسالة</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

// --- المكون الرئيسي App ---
export default function App() {
  const [dark, setDark] = useState(false);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("myCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [selectedCat, setSelectedCat] = useState("الكل");

  useEffect(() => {
    localStorage.setItem("myCart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const isExist = prev.find(item => item.id === product.id);
      if (isExist) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart(cart.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const filteredProducts = products.filter(p => selectedCat === "الكل" || p.category === selectedCat);

  return (
    <Router>
      <div dir="rtl" className={dark ? "bg-dark text-light min-vh-100" : "bg-light text-dark min-vh-100"} style={{ transition: '0.4s ease' }}>
        
        {/* Navbar */}
        <nav className={`navbar navbar-expand-lg sticky-top shadow-sm ${dark ? "navbar-dark bg-dark border-bottom border-secondary" : "bg-white"} py-3`}>
          <div className="container">
            <Link className="navbar-brand fw-bold text-primary fs-3" to="/">SHOP<span className={dark ? "text-light" : "text-dark"}>PRO</span></Link>
            <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="mainNavbar">
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-bold">
                <li className="nav-item"><Link className="nav-link px-3" to="/">الرئيسية</Link></li>
                <li className="nav-item"><a className="nav-link px-3" href="#products">المنتجات</a></li>
                <li className="nav-item"><a className="nav-link px-3" href="#contact">تواصل معنا</a></li>
              </ul>
              <div className="d-flex align-items-center gap-3">
                <button className="btn btn-link p-0 border-0 fs-4 text-decoration-none" onClick={() => setDark(!dark)}>{dark ? "☀️" : "🌙"}</button>
                <Link to="/cart" className="btn btn-primary rounded-pill px-4 position-relative d-flex align-items-center fw-bold">
                  السلة
                  <span className="badge bg-danger rounded-circle ms-2">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={
            <>
              <Hero dark={dark} />
              <div id="products" className="container my-5" style={{ scrollMarginTop: '100px' }}>
                <header className="py-5 text-center">
                  <h1 className="display-6 fw-bold">تسوق حسب ذوقك</h1>
                  <p className="text-muted">اختر القسم المفضل لديك واكتشف العروض</p>
                </header>
                <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
                  {categories.map(c => (
                    <button key={c} onClick={() => setSelectedCat(c)} className={`btn rounded-pill px-4 ${selectedCat === c ? "btn-primary shadow" : "btn-outline-secondary border-0"}`}>{c}</button>
                  ))}
                </div>
                <div className="row g-4 text-dark">
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map(p => (
                      <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={p.id} className="col-12 col-sm-6 col-lg-3">
                        <div className={`card h-100 border-0 shadow-sm rounded-4 ${dark ? "bg-secondary text-white" : "bg-white"}`}>
                          <img src={p.img} className="card-img-top" alt={p.name} style={{ height: '200px', objectFit: 'cover' }} />
                          <div className="card-body d-flex flex-column">
                            <h6 className="fw-bold">{p.name}</h6>
                            <div className="mt-auto d-flex justify-content-between align-items-center">
                              <span className="fw-bold text-primary">{p.price.toLocaleString()} ج.م</span>
                              <button onClick={() => addToCart(p)} className="btn btn-dark btn-sm rounded-circle">+</button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
              <ContactUs dark={dark} />
            </>
          } />

          <Route path="/cart" element={
            <div className="container py-5">
              <h2 className="mb-4 fw-bold text-dark">سلة المشتريات 🛒</h2>
              {cart.length === 0 ? (
                <div className="text-center py-5">
                  <p className="fs-4 text-muted">السلة فارغة حالياً</p>
                  <Link to="/" className="btn btn-primary rounded-pill px-5">ابدأ التسوق الآن</Link>
                </div>
              ) : (
                <div className="row g-4 text-dark">
                  <div className="col-lg-8">
                    {cart.map(item => (
                      <div key={item.id} className={`card mb-3 border-0 shadow-sm rounded-4 ${dark ? "bg-secondary text-white" : "bg-white"}`}>
                        <div className="card-body d-flex align-items-center gap-3">
                          <img src={item.img} alt={item.name} className="rounded-3" style={{width: '70px', height: '70px', objectFit: 'cover'}} />
                          <div className="flex-grow-1">
                            <h6 className="mb-0 fw-bold">{item.name}</h6>
                            <small>{item.price.toLocaleString()} ج.م</small>
                          </div>
                          <div className="d-flex align-items-center gap-2">
                            <button className="btn btn-sm btn-outline-primary" onClick={() => updateQuantity(item.id, -1)}>-</button>
                            <span>{item.quantity}</span>
                            <button className="btn btn-sm btn-outline-primary" onClick={() => updateQuantity(item.id, 1)}>+</button>
                          </div>
                          <button className="btn text-danger" onClick={() => removeFromCart(item.id)}>🗑️</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="col-lg-4">
                    <div className={`card border-0 shadow-sm rounded-4 p-4 ${dark ? "bg-secondary text-white" : "bg-white"}`}>
                      <h5 className="fw-bold mb-3">ملخص الطلب</h5>
                      <div className="d-flex justify-content-between mb-4 border-top pt-3">
                        <span className="fw-bold fs-5 text-dark">الإجمالي:</span>
                        <span className="fw-bold fs-5 text-primary">{totalPrice.toLocaleString()} ج.م</span>
                      </div>
                      <button className="btn btn-primary w-100 rounded-pill py-2 fw-bold">إتمام الشراء</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          } />
        </Routes>

        <footer className="py-5 text-center mt-5 opacity-50">
          <small>© 2026 جميع الحقوق محفوظة لمتجرك الاحترافي</small>
        </footer>
      </div>
    </Router>
  );
}