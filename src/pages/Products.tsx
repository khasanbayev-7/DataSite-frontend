import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { productsAPI } from '../utils/api';
import { X, Loader2, Package } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description?: string;
  specifications?: string;
  image?: string;
}

const Products = () => {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productsAPI.getProducts();
        setProducts(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching products:', err);
        setProducts([
          {
            id: 1,
            name: 'Industrial Robot Arm',
            category: 'Automation',
            price: 25000,
            description: 'High-precision 6-axis industrial robot for automated production',
            specifications: 'Payload: 10kg, Reach: 1200mm, Repeatability: ±0.05mm',
            image: 'https://images.unsplash.com/photo-1563191911-e65f8655ebf9?w=500',
          },
          {
            id: 2,
            name: 'CNC Milling Machine',
            category: 'Machinery',
            price: 45000,
            description: 'Professional CNC milling machine with advanced control system',
            specifications: 'Work table: 1000x500mm, Spindle speed: 8000rpm, Precision: 0.01mm',
            image: 'https://images.unsplash.com/photo-1565951887274-8b671063c23e?w=500',
          },
          {
            id: 3,
            name: 'Conveyor System',
            category: 'Logistics',
            price: 15000,
            description: 'Modular conveyor system for efficient material handling',
            specifications: 'Length: 10m, Speed: 0-60m/min, Load capacity: 50kg/m',
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500',
          },
          {
            id: 4,
            name: 'Quality Control Scanner',
            category: 'Testing',
            price: 18000,
            description: '3D laser scanner for automated quality inspection',
            specifications: 'Accuracy: 0.02mm, Scan speed: 1.5M points/sec, Working range: 500mm',
            image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500',
          },
          {
            id: 5,
            name: 'Hydraulic Press',
            category: 'Machinery',
            price: 35000,
            description: 'Heavy-duty hydraulic press for metal forming operations',
            specifications: 'Force: 200 tons, Stroke: 400mm, Table size: 800x800mm',
            image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500',
          },
          {
            id: 6,
            name: 'Welding Robot',
            category: 'Automation',
            price: 32000,
            description: 'Automated welding robot with intelligent path planning',
            specifications: 'Welding types: MIG/MAG/TIG, Reach: 1400mm, Precision: ±0.08mm',
            image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=500',
          },
        ]);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = ['all', ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
      </div>
    );
  }

  if (error && products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
        <div className="text-center">
          <p className="text-xl text-red-400">{t('common.error')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="relative h-64 flex items-center justify-center bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950" />
        <motion.h1
          className="relative text-4xl md:text-6xl font-bold text-white z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {t('products.title')}
        </motion.h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          className="flex flex-wrap gap-3 mb-12 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/50'
                  : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
              }`}
            >
              {category === 'all' ? t('products.allCategories') : category}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 hover:border-cyan-500/50 cursor-pointer"
                onClick={() => setSelectedProduct(product)}
                whileHover={{ y: -8 }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image || 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=500'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-sm rounded-full border border-cyan-500/30">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-cyan-400">
                      ${product.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-400">{t('products.viewDetails')}</span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-lg z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-cyan-500/30 shadow-2xl shadow-cyan-500/20"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-slate-900/80 backdrop-blur-sm rounded-lg text-white hover:bg-cyan-500 transition-colors"
                >
                  <X size={24} />
                </button>
                <div className="aspect-[16/9] overflow-hidden rounded-t-2xl">
                  <img
                    src={selectedProduct.image || 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800'}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Package className="w-6 h-6 text-cyan-400" />
                  <span className="px-4 py-1.5 bg-cyan-500/20 text-cyan-400 rounded-full border border-cyan-500/30">
                    {selectedProduct.category}
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">
                  {selectedProduct.name}
                </h2>
                <p className="text-gray-300 text-lg mb-6">{selectedProduct.description}</p>
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {t('products.specifications')}
                  </h3>
                  <p className="text-gray-300">{selectedProduct.specifications}</p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-700 pt-6">
                  <div>
                    <span className="text-gray-400 text-sm block mb-1">{t('products.price')}</span>
                    <span className="text-4xl font-bold text-cyan-400">
                      ${selectedProduct.price.toLocaleString()}
                    </span>
                  </div>
                  <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
                    {t('contacts.formTitle')}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;
