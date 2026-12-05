'use client';

import { useState, useEffect } from 'react';
import { uploadImageToCloudinary } from '../../hooks';
import toast from 'react-hot-toast';
import { useAuth } from '../../lib/firebase/AuthContext';
import {
  Package,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Search,
  Plus,
  X,
  Upload,
  Check,
  Ban,
} from 'lucide-react';

export default function AddProductForm() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [weight, setWeight] = useState('');
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState('');
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isPublish, setIsPublish] = useState(true);
  const { currentUser } = useAuth();

  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductList, setShowProductList] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    if (showProductList) {
      fetchProducts();
    }
  }, [showProductList]);

  const fetchProducts = async () => {
    try {
      const token = await currentUser?.getIdToken();
      const res = await fetch('/api/products/get?status=all', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setProducts(data.data);
      } else {
        toast.error('প্রোডাক্ট লোড করতে সমস্যা হয়েছে');
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('প্রোডাক্ট লোড করতে সমস্যা হয়েছে');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const resetForm = () => {
    setName('');
    setPrice('');
    setWeight('');
    setImage(null);
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setPreview(null);
    setDescription('');
    setIsPublish(true);
    setEditingProduct(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image && !editingProduct) {
      return toast.error('দয়া করে একটি ইমেজ সিলেক্ট করুন!');
    }

    setLoading(true);

    try {
      let imageUrl = editingProduct ? editingProduct.image : null;

      if (image) {
        imageUrl = await uploadImageToCloudinary(image);
      }

      const endpoint = editingProduct
        ? `/api/products/${editingProduct._id}`
        : '/api/products/post';
      const method = editingProduct ? 'PUT' : 'POST';
      const formattedData = {
        name,
        description,
        price: Number(price),
        image: imageUrl,
        weight,
        isPublish,
      };
      const token = await currentUser?.getIdToken();
      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formattedData),
      });

      const responseData = await response.json();

      if (!response.ok || !responseData.success) {
        throw new Error(responseData.error || 'ডাটা সেভ করতে সমস্যা হয়েছে');
      }

      toast.success(
        editingProduct ? 'প্রোডাক্ট আপডেট হয়েছে!' : 'প্রোডাক্ট সফলভাবে যোগ হয়েছে!',
      );

      resetForm();
      if (showProductList) {
        fetchProducts();
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.message || 'আপলোডে সমস্যা হয়েছে!');
    } finally {
      setLoading(false);
    }
  };

  const togglePublishStatus = async (productId, currentStatus) => {
    try {
      const token = await currentUser?.getIdToken();
      const res = await fetch(`/api/products/${productId}/publish`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isPublish: !currentStatus }),
      });
      const data = await res.json();

      if (data.success) {
        toast.success(
          !currentStatus ? 'প্রোডাক্ট পাবলিশ হয়েছে!' : 'প্রোডাক্ট আনপাবলিশ হয়েছে!',
        );
        fetchProducts();
      } else {
        toast.error('স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে');
      }
    } catch (error) {
      console.error('Error toggling publish status:', error);
      toast.error('স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setPrice(product.price.toString());
    setWeight(product.weight);
    setDescription(product.description || '');
    setIsPublish(product.isPublish !== undefined ? product.isPublish : true);
    setPreview(product.image);
    setImage(null);
    setShowProductList(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.success('প্রোডাক্ট এডিট এর জন্য ফর্মে যুক্ত হয়েছে');
  };

  const handleDelete = async (productId) => {
    try {
      const token = await currentUser?.getIdToken();
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (data.success) {
        toast.success('প্রোডাক্ট ডিলিট হয়েছে!');
        fetchProducts();
        setDeleteConfirm(null);
      } else {
        toast.error('ডিলিট করতে সমস্যা হয়েছে');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('ডিলিট করতে সমস্যা হয়েছে');
    }
  };

  const cancelEdit = () => {
    resetForm();
    toast.success('এডিট বাতিল করা হয়েছে');
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterStatus === 'all' ||
      (filterStatus === 'published' && product.isPublish) ||
      (filterStatus === 'unpublished' && !product.isPublish);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {showProductList
              ? 'All Store Products'
              : editingProduct
              ? 'Edit Product'
              : 'Add New Product'}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {showProductList
              ? 'Manage pricing, visibility, and details of your mango catalog'
              : editingProduct
              ? 'Update the selected product information below'
              : 'Fill in the details to publish a new product to your store'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowProductList(!showProductList);
            if (!showProductList) resetForm();
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#132A1E] hover:bg-orange-600 text-white rounded-xl text-sm font-semibold transition-colors shadow-xs cursor-pointer"
        >
          {showProductList ? <Plus className="w-4 h-4" /> : <Package className="w-4 h-4" />}
          <span>{showProductList ? 'Add New Product' : 'View All Products'}</span>
        </button>
      </div>

      {/* Product List View */}
      {showProductList && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200/80 flex flex-col lg:flex-row gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
              />
            </div>

            <div className="inline-flex gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200/70 overflow-x-auto">
              {[
                { id: 'all', label: `All (${products.length})` },
                {
                  id: 'published',
                  label: `Published (${products.filter((p) => p.isPublish).length})`,
                },
                {
                  id: 'unpublished',
                  label: `Draft (${products.filter((p) => !p.isPublish).length})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterStatus(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition whitespace-nowrap cursor-pointer ${
                    filterStatus === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-6">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-14">
                <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3 text-slate-400">
                  <Package className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-slate-900">No products found</h3>
                <p className="text-sm text-slate-500 mt-1">
                  {searchTerm
                    ? 'Try adjusting your search terms'
                    : 'Start by adding your first product'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredProducts.map((product) => (
                  <div
                    key={product._id}
                    className="bg-slate-50/70 rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col justify-between"
                  >
                    <div className="p-4 sm:p-5 flex gap-4">
                      <img
                        src={product.image || '/placeholder.svg'}
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded-xl border border-slate-200 bg-white shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-slate-900 text-base truncate">
                            {product.name}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
                              product.isPublish
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {product.isPublish ? 'Published' : 'Draft'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                          {product.description}
                        </p>
                        <div className="flex items-center gap-3 mt-3">
                          <span className="text-lg font-bold text-emerald-800">
                            ৳{product.price}
                          </span>
                          {product.weight && (
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600">
                              {product.weight}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="px-4 py-3 bg-white border-t border-slate-200/80 space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => togglePublishStatus(product._id, product.isPublish)}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                            product.isPublish
                              ? 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
                              : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                          }`}
                        >
                          {product.isPublish ? (
                            <EyeOff className="w-3.5 h-3.5" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                          <span>{product.isPublish ? 'Unpublish' : 'Publish'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleEdit(product)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold transition cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteConfirm(product._id)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-semibold transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>

                      {deleteConfirm === product._id && (
                        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <p className="text-rose-800 text-xs font-semibold">
                            Confirm delete this product?
                          </p>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleDelete(product._id)}
                              className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              Yes, Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteConfirm(null)}
                              className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add / Edit Form */}
      {!showProductList && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden max-w-3xl">
          <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Product Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g., রাজশাহীর ল্যাংড়া আম (৫ কেজি)"
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Price (BDT) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g., 650"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Weight <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., 5 kg, 10 kg"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                required
                placeholder="Describe taste, origin, and packaging details..."
                rows={4}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Product Image {!editingProduct && <span className="text-rose-500">*</span>}
              </label>
              <div className="border-2 border-dashed border-slate-300 rounded-2xl hover:border-orange-400 transition bg-slate-50/70">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="fileInput"
                />
                <label htmlFor="fileInput" className="cursor-pointer block">
                  {preview ? (
                    <div className="relative p-5">
                      <img
                        src={preview}
                        className="h-36 w-36 object-cover rounded-xl mx-auto shadow-sm border border-slate-200"
                        alt="preview"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setPreview(null);
                          setImage(null);
                        }}
                        className="absolute top-3 right-3 p-1.5 bg-rose-600 text-white rounded-full hover:bg-rose-700 transition"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <Upload className="w-9 h-9 text-slate-400 mx-auto mb-2.5" />
                      <p className="text-slate-700 text-sm font-semibold">Click to upload image</p>
                      <p className="text-xs text-slate-400 mt-1">PNG, JPG, JPEG up to 5MB</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Publish Status
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setIsPublish(true)}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-semibold transition cursor-pointer ${
                    isPublish
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>Publish Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPublish(false)}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-semibold transition cursor-pointer ${
                    !isPublish
                      ? 'border-amber-500 bg-amber-50 text-amber-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <Ban className="w-4 h-4" />
                  <span>Save as Draft</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                disabled={loading}
                type="submit"
                className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-xl text-sm transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? (
                  <span className="inline-flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing...</span>
                  </span>
                ) : editingProduct ? (
                  'Update Product'
                ) : (
                  'Create Product'
                )}
              </button>

              {editingProduct && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
