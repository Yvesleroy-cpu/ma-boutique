import React from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { CatalogueView } from './components/CatalogueView';
import { CartView } from './components/CartView';
import { ProductDetailView } from './components/ProductDetailView';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { BerlunyPageLoader } from './components/BerlunySpinner';
import { motion, AnimatePresence } from 'motion/react';

const MainContent: React.FC = () => {
  const { currentPage, selectedProductDetail, setCurrentPage, isPageLoading, pageLoadingLabel } = useCart();

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header />

      {/* Global Brand Spinner Overlay */}
      <AnimatePresence>
        {isPageLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <BerlunyPageLoader label={pageLoadingLabel} />
          </motion.div>
        )}
      </AnimatePresence>

      <main className={`flex-1 ${currentPage === 'cart' ? 'py-0' : 'max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-8'}`}>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <HomeView />
            </motion.div>
          )}

          {currentPage === 'catalog' && (
            <motion.div
              key="catalog"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <CatalogueView />
            </motion.div>
          )}

          {currentPage === 'cart' && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <CartView onExplore={() => setCurrentPage('catalog')} />
            </motion.div>
          )}

          {currentPage === 'product' && selectedProductDetail && (
            <motion.div
              key={`product-${selectedProductDetail.id}`}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ProductDetailView
                product={selectedProductDetail}
                onBack={() => setCurrentPage('catalog')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <MainContent />
    </CartProvider>
  );
}
