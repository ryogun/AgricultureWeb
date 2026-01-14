
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import VideoBanner from './components/VideoBanner';
import Projects from './components/Projects';
import CTASection from './components/CTASection';
import FAQ from './components/FAQ';
import Team from './components/Team';
import Blog from './components/Blog';
import PartnerLogos from './components/PartnerLogos';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import ServiceDetailPage from './components/ServicesDetailPage';
import ProjectsPage from './components/ProjectsPage';
import ProjectDetailPage from './components/ProjectDetailPage';
import NewsList from './components/NewsList';
import NewsDetail from './components/NewsDetail';
import ShopList from './components/ShopList';
import ShopDetail from './components/ShopDetail';
import ContactPage from './components/ContactPage';
import CartPage from './components/CartPage';

export type ViewType = 'home' | 'about' | 'services' | 'service-detail' | 'projects' | 'project-detail' | 'news' | 'news-detail' | 'shop' | 'shop-detail' | 'contact' | 'cart';

export interface CartItem {
  id: string;
  name: string;
  price: string;
  img: string;
  qty: number;
}

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('home');
  const [selectedService, setSelectedService] = useState<string>('agriculture');
  const [selectedProject, setSelectedProject] = useState<string>('easy-harvesting');
  const [selectedNews, setSelectedNews] = useState<string>('food-production');
  const [selectedProduct, setSelectedProduct] = useState<string>('tomato');
  const [cart, setCart] = useState<CartItem[]>([]);

  const navigateTo = (page: ViewType, id?: string) => {
    setView(page);
    if (page === 'service-detail' && id) setSelectedService(id);
    if (page === 'project-detail' && id) setSelectedProject(id);
    if (page === 'news-detail' && id) setSelectedNews(id);
    if (page === 'shop-detail' && id) setSelectedProduct(id);
    window.scrollTo(0, 0);
  };

  const addToCart = (product: any, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, qty: item.qty + quantity } : item
        );
      }
      return [...prev, { ...product, qty: quantity }];
    });
  };

  const updateCartQty = (id: string, newQty: number) => {
    if (newQty < 1) {
      setCart(prev => prev.filter(item => item.id !== id));
    } else {
      setCart(prev => prev.map(item => item.id === id ? { ...item, qty: newQty } : item));
    }
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="agriculture-web">
      <Navbar onNavigate={navigateTo} currentView={view} cartCount={cart.reduce((sum, item) => sum + item.qty, 0)} />
      <main>
        {view === 'home' ? (
          <>
            <Hero />
            <About />
            <Services onServiceClick={(id: string) => navigateTo('service-detail', id)} />
            <VideoBanner />
            <Projects />
            <CTASection />
            <FAQ />
            <Team />
            <Blog />
            <PartnerLogos />
            <Contact />
          </>
        ) : view === 'about' ? (
          <AboutPage />
        ) : view === 'services' ? (
          <ServicesPage onServiceClick={(id: string) => navigateTo('service-detail', id)} />
        ) : view === 'projects' ? (
          <ProjectsPage onProjectClick={(id: string) => navigateTo('project-detail', id)} />
        ) : view === 'project-detail' ? (
          <ProjectDetailPage projectId={selectedProject} onProjectClick={(id: string) => navigateTo('project-detail', id)} />
        ) : view === 'news' ? (
          <NewsList onNewsClick={(id: string) => navigateTo('news-detail', id)} />
        ) : view === 'news-detail' ? (
          <NewsDetail newsId={selectedNews} onNewsClick={(id: string) => navigateTo('news-detail', id)} />
        ) : view === 'shop' ? (
          <ShopList 
            onProductClick={(id: string) => navigateTo('shop-detail', id)} 
            onAddToCart={addToCart}
          />
        ) : view === 'shop-detail' ? (
          <ShopDetail 
            productId={selectedProduct} 
            onAddToCart={addToCart}
          />
        ) : view === 'contact' ? (
          <ContactPage />
        ) : view === 'cart' ? (
          <CartPage 
            cart={cart} 
            onUpdateQty={updateCartQty} 
            onRemove={removeFromCart} 
            onNavigate={navigateTo}
          />
        ) : (
          <ServiceDetailPage 
            serviceId={selectedService} 
            onCategoryClick={(id: string) => navigateTo('service-detail', id)} 
          />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
