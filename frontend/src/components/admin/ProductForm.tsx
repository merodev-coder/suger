'use client';

import React, { useState } from 'react';
import { X, Upload, Image as ImageIcon } from 'lucide-react';
import { createProduct, updateProduct, type ApiProduct } from '@/lib/productsApi';
import type { ProductType } from '@/lib/productSchema';
import type { BadgeType } from '@/components/SugarProductCard';
import { useUploadThing } from '@/utils/uploadthing';
import type { OurFileRouter } from '@/app/api/uploadthing/core';

interface ProductFormProps {
  product?: ApiProduct;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const categoryLabels: Record<ProductType, string> = {
  skincare: 'Weekly Skincare',
  haircare: 'Hair Care',
  makeup: 'Makeup',
  accessories: 'Accessories',
  bundles: 'Sugar Friends',
};

const badgeOptions = [
  { value: 'new', label: 'new' },
  { value: 'bestseller', label: 'bestseller' },
  { value: 'limited', label: 'limited' },
  { value: 'natural', label: 'natural' },
  { value: 'professional', label: 'professional' },
  { value: 'skincare', label: 'skincare' },
  { value: 'offer', label: 'offer' },
];

export default function ProductForm({ product, isOpen, onClose, onSuccess }: ProductFormProps) {
  const [loading, setLoading] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>(product?.images || []);
  const [mainImage, setMainImage] = useState<string>(product?.image || '');
  const [uploading, setUploading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: product?.name || '',
    category: product?.category || 'skincare' as ProductType,
    subcategory: product?.subcategory || '',
    price: product?.price || 0,
    oldPrice: product?.oldPrice || 0,
    description: product?.description || '',
    image: product?.image || '',
    images: product?.images?.join(', ') || '',
    badge: product?.badge || '',
    colors: product?.colors?.join(', ') || '',
    tags: product?.tags?.join(', ') || '',
    stockCount: product?.stockCount || 0,
    isFeatured: product?.isFeatured || false,
    isActive: product?.isActive !== false,
  });

  // Dynamic variants state
  const [variants, setVariants] = useState<{
    colors: string[];
    sizes: string[];
    styles: string[];
  }>({
    colors: product?.colors || [],
    sizes: [],
    styles: [],
  });

  const [newVariant, setNewVariant] = useState({
    type: 'color' as 'color' | 'size' | 'style',
    name: '',
  });

  const { startUpload, isUploading } = useUploadThing('productImages');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
               type === 'number' ? Number(value) || 0 : value
    }));
  };

  const handleFileUpload = async (files: File[]) => {
    setUploading(true);
    try {
      const uploadedFiles = await startUpload(files);
      // Add uploaded images to state
      if (uploadedFiles) {
        const newUrls = uploadedFiles.map((file: any) => file.url);
        setUploadedImages(prev => [...prev, ...newUrls]);
        
        // Set first image as main if no main image set
        if (!mainImage && newUrls.length > 0) {
          setMainImage(newUrls[0]);
        }
      }
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = (url: string) => {
    setUploadedImages(prev => prev.filter(img => img !== url));
    if (mainImage === url) {
      setMainImage(uploadedImages.find(img => img !== url) || '');
    }
  };

  const handleSetMainImage = (url: string) => {
    setMainImage(url);
  };

  const handleAddVariant = () => {
    if (!newVariant.name.trim()) return;
    
    setVariants(prev => ({
      ...prev,
      [`${newVariant.type}s`]: [...prev[`${newVariant.type}s`], newVariant.name.trim()]
    }));
    
    setNewVariant({ type: 'color', name: '' });
  };

  const handleRemoveVariant = (type: 'color' | 'size' | 'style', name: string) => {
    setVariants(prev => ({
      ...prev,
      [`${type}s`]: prev[`${type}s`].filter(v => v !== name)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const productData = {
        name: formData.name,
        category: formData.category,
        subcategory: formData.subcategory || undefined,
        price: Number(formData.price) || 0,
        oldPrice: formData.oldPrice === 0 ? undefined : Number(formData.oldPrice) || undefined,
        description: formData.description || undefined,
        image: mainImage || undefined,
        images: uploadedImages || [],
        badge: formData.badge === '' ? null : formData.badge as BadgeType,
        colors: [...variants.colors, ...formData.colors.split(',').map(color => color.trim()).filter(Boolean)],
        tags: [
          ...formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
          ...variants.colors.map(color => `color:${color}`),
          ...variants.sizes.map(size => `size:${size}`),
          ...variants.styles.map(style => `style:${style}`)
        ],
        stockCount: Number(formData.stockCount) || 0,
        isFeatured: Boolean(formData.isFeatured),
        isActive: Boolean(formData.isActive),
      };

      // Log the data being sent for debugging
      console.log('Sending product data:', JSON.stringify(productData, null, 2));

      if (product) {
        await updateProduct(product.id, productData);
      } else {
        await createProduct(productData);
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error('Failed to save product:', error);
      alert('Failed to save product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Panel */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sugar-border">
          <h3 className="text-xl font-bold text-crimson">
            {product ? 'Edit Product' : 'Add New Product'}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-pink-50 text-text-muted"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Product Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input-field w-full"
                placeholder="Enter product name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="input-field w-full"
              >
                {Object.entries(categoryLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Subcategory */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Subcategory
            </label>
            <input
              type="text"
              name="subcategory"
              value={formData.subcategory}
              onChange={handleChange}
              className="input-field w-full"
              placeholder="Enter subcategory"
            />
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Price (SAR) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="input-field w-full"
                placeholder="0.00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Old Price (SAR)
              </label>
              <input
                type="number"
                name="oldPrice"
                value={formData.oldPrice}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="input-field w-full"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="input-field w-full"
              placeholder="Enter product description"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Product Images
            </label>
            
            {/* Upload Area */}
            <div className="border-2 border-dashed border-sugar-border rounded-lg p-6 text-center hover:border-pink transition-colors">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  if (files.length > 0) {
                    handleFileUpload(files);
                  }
                }}
                disabled={uploading}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="cursor-pointer flex flex-col items-center gap-3"
              >
                <Upload size={32} className="text-pink" />
                <div>
                  <p className="text-sm font-medium text-text-primary">
                    {uploading ? 'Uploading...' : 'Click to upload images'}
                  </p>
                  <p className="text-xs text-text-muted mt-1">
                    PNG, JPG, GIF up to 8MB each (max 10 files)
                  </p>
                </div>
              </label>
            </div>

            {/* Uploaded Images */}
            {uploadedImages.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-text-primary mb-2">Uploaded Images</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {uploadedImages.map((url, index) => (
                    <div key={url} className="relative group">
                      <img
                        src={url}
                        alt={`Product image ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg border border-sugar-border"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleSetMainImage(url)}
                          className={`p-1.5 rounded text-xs ${
                            mainImage === url
                              ? 'bg-pink text-white'
                              : 'bg-white/80 text-gray-700 hover:bg-white'
                          }`}
                        >
                          {mainImage === url ? 'Main' : 'Set Main'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(url)}
                          className="p-1.5 rounded bg-red-500 text-white hover:bg-red-600 text-xs"
                        >
                          Remove
                        </button>
                      </div>
                      {mainImage === url && (
                        <div className="absolute top-2 right-2 bg-pink text-white text-xs px-2 py-1 rounded-full">
                          Main
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Badge */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Badge
            </label>
            <select
              name="badge"
              value={formData.badge}
              onChange={handleChange}
              className="input-field w-full"
            >
              <option value="">No Badge</option>
              {badgeOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>

          {/* Colors & Tags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Colors (comma-separated)
              </label>
              <input
                type="text"
                name="colors"
                value={formData.colors}
                onChange={handleChange}
                className="input-field w-full"
                placeholder="Red, Blue, Green"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className="input-field w-full"
                placeholder="tag1, tag2, tag3"
              />
            </div>
          </div>

          {/* Stock & Status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Stock Count
              </label>
              <input
                type="number"
                name="stockCount"
                value={formData.stockCount}
                onChange={handleChange}
                min="0"
                className="input-field w-full"
                placeholder="0"
              />
            </div>

            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={formData.isFeatured}
                  onChange={handleChange}
                  className="w-4 h-4 text-pink border-sugar-border rounded focus:ring-pink"
                />
                <span className="text-sm text-text-primary">Featured</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="w-4 h-4 text-pink border-sugar-border rounded focus:ring-pink"
                />
                <span className="text-sm text-text-primary">Active</span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-sugar-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-text-muted hover:text-text-primary transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center gap-2 text-sm py-2.5 px-5 disabled:opacity-50"
            >
              {loading ? 'Saving...' : (product ? 'Update Product' : 'Add Product')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
