'use client';
import { useEffect, useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { FiBox } from 'react-icons/fi';

const categories = [ "Utensils", "Pots", "Sculptures", "Decor", "Planters", "Toys", "Tiles", "Others" ];

const validationSchema = Yup.object({
  title: Yup.string().min(3).max(100).required('Title is required'),
  description: Yup.string().min(10).required('Description is required'),
  price: Yup.number().min(0).required('Price is required'),
  category: Yup.string().oneOf(categories).required('Category is required'),
  stock: Yup.number().min(0).required('Stock is required'),
});

export default function EditProductPage({ params }) {
  const [product, setProduct] = useState(null);
  const router = useRouter();
  const { id } = params;

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        try {
          const res = await axios.get(`https://earthhandart-1.onrender.com/api/products/get/${id}`);
          setProduct(res.data);
        } catch (error) {
          console.error("Failed to fetch product:", error);
          alert('Failed to load product data.');
        }
      };
      fetchProduct();
    }
  }, [id]);

  if (!product) {
    return <div className="text-center p-8">Loading product details...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-lg shadow-lg mt-12">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-gray-800">
        <FiBox className="text-blue-600" /> Edit Product
      </h2>
      <Formik
        initialValues={{
          title: product.title || '',
          description: product.description || '',
          price: product.price || '',
          category: product.category || '',
          stock: product.stock || '',
        }}
        validationSchema={validationSchema}
        enableReinitialize // This is important to update the form when `product` loads
        onSubmit={async (values, { setSubmitting }) => {
          try {
            await axios.put(`https://earthhandart-1.onrender.com/api/products/update/${id}`, values);
            alert('Product updated successfully!');
            router.push('/admin/manage-product');
          } catch (err) {
            alert('Failed to update product');
          }
          setSubmitting(false);
        }}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-6">
            <div>
              <label className="block font-semibold mb-2 text-gray-700">Title</label>
              <Field name="title" className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <ErrorMessage name="title" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            <div>
              <label className="block font-semibold mb-2 text-gray-700">Description</label>
              <Field as="textarea" name="description" className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" rows={4} />
              <ErrorMessage name="description" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            <div>
              <label className="block font-semibold mb-2 text-gray-700">Price</label>
              <Field name="price" type="number" className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <ErrorMessage name="price" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            <div>
              <label className="block font-semibold mb-2 text-gray-700">Stock</label>
              <Field name="stock" type="number" className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <ErrorMessage name="stock" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            <div>
              <label className="block font-semibold mb-2 text-gray-700">Category</label>
              <Field as="select" name="category" className="w-full px-4 py-2 border rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-400">
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </Field>
              <ErrorMessage name="category" component="div" className="text-red-500 text-sm mt-1" />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition disabled:bg-blue-300"
              disabled={isSubmitting}
            >
              Update Product
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
} 