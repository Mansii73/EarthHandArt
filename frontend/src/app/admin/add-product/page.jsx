'use client';

import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import { TbUpload, TbPhoto, TbLoader, TbX } from 'react-icons/tb';

const CLOUDINARY_CLOUD_NAME = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || 'dumdonjup';
const CLOUDINARY_UPLOAD_PRESET = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET || 'ecommerce';
const API_BASE_URL = 'https://earthhandart-1.onrender.com/api/products/add';

const uploadImageToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
  try {
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
    return response.data.secure_url;
  } catch (error) {
    throw new Error('Image upload failed. Please check console for details.');
  }
};

const CATEGORY_ENUM = [
  "Utensils", "Pots", "Sculptures", "Decor", "Planters", "Toys", "Tiles", "Others"
];

const ProductSchema = Yup.object().shape({
  title: Yup.string().min(3).max(100).required('Title is required.'),
  image: Yup.array().min(1, 'At least one image is required.').required('Images are required.'),
  description: Yup.string().min(10).required('Description is required.'),
  price: Yup.number().min(0).typeError('Price must be a number.').required('Price is required.'),
  category: Yup.string().oneOf(CATEGORY_ENUM, 'Invalid category selected.').required('Category is required.'),
  stock: Yup.number().min(0).integer('Stock must be an integer.').typeError('Stock must be a number.').required('Stock is required.'),
  rating: Yup.number().min(0).max(5).typeError('Rating must be a number.').nullable(),
});

const AddProductPage = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [isUploadingImages, setIsUploadingImages] = useState(false);

  const handleFileChange = (event, setFieldValue) => {
    const files = Array.from(event.target.files);
    setSelectedFiles(files);
    setImagePreviews(files.map(file => URL.createObjectURL(file)));
    setFieldValue('image', files.length > 0 ? ['dummy'] : [], true);
  };

  const removeImage = (index, setFieldValue) => {
    const newSelectedFiles = [...selectedFiles];
    newSelectedFiles.splice(index, 1);
    setSelectedFiles(newSelectedFiles);

    const newImagePreviews = [...imagePreviews];
    URL.revokeObjectURL(newImagePreviews[index]);
    newImagePreviews.splice(index, 1);
    setImagePreviews(newImagePreviews);
    setFieldValue('image', newSelectedFiles.length > 0 ? ['dummy'] : [], true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 font-inter">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl max-w-5xl w-full border border-gray-200">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-8">Add New Product</h1>
        <Formik
          initialValues={{
            title: '',
            image: [],
            description: '',
            price: '',
            category: '',
            stock: '',
            rating: '',
          }}
          validationSchema={ProductSchema}
          onSubmit={async (values, { setSubmitting, resetForm, setFieldValue }) => {
            setSubmitting(true);
            setIsUploadingImages(true);
            toast.loading('Uploading images...');
            let imageUrls = [];
            try {
              if (selectedFiles.length === 0) {
                setFieldValue('image', [], true);
                toast.dismiss();
                toast.error('At least one image must be selected for upload.');
                setIsUploadingImages(false);
                setSubmitting(false);
                return;
              }
              const uploadPromises = selectedFiles.map(file => uploadImageToCloudinary(file));
              imageUrls = await Promise.all(uploadPromises);
              setFieldValue('image', imageUrls, false);
              toast.dismiss();
              toast.success('Images uploaded successfully!');
            } catch (uploadError) {
              toast.dismiss();
              toast.error(uploadError.message || 'Error uploading images.');
              setIsUploadingImages(false);
              setSubmitting(false);
              return;
            }

            try {
              const productData = {
                ...values,
                image: imageUrls,
              };
              toast.loading('Adding product data...');
              const response = await axios.post(API_BASE_URL, productData);
              toast.dismiss();
              toast.success('Product added successfully!');
              resetForm();
              setSelectedFiles([]);
              setImagePreviews([]);
              // Optionally, you can redirect or update product list here
            } catch (apiError) {
              toast.dismiss();
              let errorMessage = 'Failed to add product.';
              if (apiError.response && apiError.response.data && apiError.response.data.errors) {
                errorMessage = apiError.response.data.errors.join(', ');
              } else if (apiError.response && apiError.response.data && apiError.response.data.message) {
                errorMessage = apiError.response.data.message;
              }
              toast.error(errorMessage);
            } finally {
              setIsUploadingImages(false);
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting, values, errors, touched, setFieldValue }) => (
            <Form className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Title */}
              <div className="col-span-full">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <Field
                  type="text"
                  id="title"
                  name="title"
                  placeholder="e.g., Handmade Clay Vase"
                  className={`mt-1 block w-full p-3 border ${errors.title && touched.title ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out`}
                />
                <ErrorMessage name="title" component="div" className="text-red-500 text-xs mt-1" />
              </div>
              {/* Image Upload */}
              <div className="col-span-full">
                <label htmlFor="imageUpload" className="block text-sm font-medium text-gray-700 mb-1">Product Images</label>
                <div className="flex items-center justify-center w-full">
                  <label
                    htmlFor="imageUpload"
                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
                  >
                    {isUploadingImages ? (
                      <TbLoader className="w-8 h-8 text-blue-500 animate-spin" />
                    ) : (
                      <TbUpload className="w-8 h-8 text-gray-400" />
                    )}
                    <p className="mt-2 text-sm text-gray-500">
                      {isUploadingImages ? 'Uploading...' : (selectedFiles.length > 0 ? `${selectedFiles.length} files selected` : 'Click to upload or drag & drop')}
                    </p>
                    <p className="text-xs text-gray-400">SVG, PNG, JPG, GIF or WEBP (Max 5MB per file)</p>
                    <input
                      id="imageUpload"
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={e => handleFileChange(e, setFieldValue)}
                      disabled={isSubmitting || isUploadingImages}
                    />
                  </label>
                </div>
                {imagePreviews.length > 0 && (
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {imagePreviews.map((src, index) => (
                      <div key={index} className="relative w-full h-24 rounded-lg overflow-hidden border border-gray-200 shadow-sm group">
                        <img src={src} alt={`Product preview ${index + 1}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeImage(index, setFieldValue)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          aria-label={`Remove image ${index + 1}`}
                        >
                          <TbX className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <ErrorMessage name="image" component="div" className="text-red-500 text-xs mt-1" />
              </div>
              {/* Description */}
              <div className="col-span-full">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <Field
                  as="textarea"
                  id="description"
                  name="description"
                  rows="4"
                  placeholder="A detailed description of the product features and benefits..."
                  className={`mt-1 block w-full p-3 border ${errors.description && touched.description ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out`}
                />
                <ErrorMessage name="description" component="div" className="text-red-500 text-xs mt-1" />
              </div>
              {/* Price */}
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                <Field
                  type="number"
                  id="price"
                  name="price"
                  placeholder="e.g., 99.99"
                  className={`mt-1 block w-full p-3 border ${errors.price && touched.price ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out`}
                />
                <ErrorMessage name="price" component="div" className="text-red-500 text-xs mt-1" />
              </div>
              {/* Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <Field
                  as="select"
                  id="category"
                  name="category"
                  className={`mt-1 block w-full p-3 border ${errors.category && touched.category ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out`}
                >
                  <option value="">Select a Category</option>
                  {CATEGORY_ENUM.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </Field>
                <ErrorMessage name="category" component="div" className="text-red-500 text-xs mt-1" />
              </div>
              {/* Stock */}
              <div>
                <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
                <Field
                  type="number"
                  id="stock"
                  name="stock"
                  placeholder="e.g., 150"
                  className={`mt-1 block w-full p-3 border ${errors.stock && touched.stock ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out`}
                />
                <ErrorMessage name="stock" component="div" className="text-red-500 text-xs mt-1" />
              </div>
              {/* Rating */}
              <div>
                <label htmlFor="rating" className="block text-sm font-medium text-gray-700 mb-1">Rating (0-5)</label>
                <Field
                  type="number"
                  id="rating"
                  name="rating"
                  step="0.1"
                  placeholder="e.g., 4.5"
                  className={`mt-1 block w-full p-3 border ${errors.rating && touched.rating ? 'border-red-500' : 'border-gray-300'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out`}
                />
                <ErrorMessage name="rating" component="div" className="text-red-500 text-xs mt-1" />
              </div>
              {/* Submit Button */}
              <div className="col-span-full mt-6">
                <button
                  type="submit"
                  disabled={isSubmitting || isUploadingImages}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-lg text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-300 ease-in-out
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                >
                  {(isSubmitting || isUploadingImages) ? (
                    <>
                      <TbLoader className="animate-spin" />
                      {isUploadingImages ? 'Uploading Images...' : 'Adding Product...'}
                    </>
                  ) : (
                    <>
                      <TbPhoto className="w-5 h-5" />
                      Add Product
                    </>
                  )}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddProductPage;