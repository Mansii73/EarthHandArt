'use client';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

const validationSchema = Yup.object({
  fullName: Yup.string()
    .min(3, 'Full name must be at least 3 characters')
    .required('Full name is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Please confirm your password'),
});

export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  const [isCheckingBackend, setIsCheckingBackend] = useState(true);

  // Check backend connection on component mount (non-blocking)
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000); // 2 second timeout
        
        const response = await fetch('https://earthhandart-1.onrender.com/api/products/getall', {
          method: 'GET',
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        setIsBackendConnected(response.ok);
      } catch (err) {
        console.error('Backend connection failed:', err);
        setIsBackendConnected(false);
      } finally {
        setIsCheckingBackend(false);
      }
    };
    
    // Don't block page rendering - check in background
    checkBackend();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Left: Form */}
      <div className="w-full md:w-1/2 flex justify-center">
        <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-md relative z-10">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-[#2a4365]">
            Join EarthHand Art
          </h2>
          <p className="mt-2 text-center text-md text-gray-700">
            Create your free account and start your journey with handmade art!
          </p>
          <div className="flex flex-col gap-2 mt-4 mb-2">
            <div className="flex items-center gap-2">
              <span className="text-green-600 text-lg">✓</span>
              <span className="text-gray-700 text-sm">Access exclusive artisan collections</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 text-lg">✓</span>
              <span className="text-gray-700 text-sm">Save your favorite pieces</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-600 text-lg">✓</span>
              <span className="text-gray-700 text-sm">Get early access to new launches</span>
            </div>
          </div>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{' '}
            <Link href="/user-login" className="font-medium text-blue-600 hover:text-blue-500">
              sign in to your existing account
            </Link>
          </p>
        </div>
        {/* Backend Connection Status */}
        {isCheckingBackend && (
          <div className="mb-4 p-3 rounded bg-blue-100 text-blue-800 text-center text-sm">
            🔄 Checking server connection...
          </div>
        )}
        {!isCheckingBackend && !isBackendConnected && (
          <div className="mb-4 p-3 rounded bg-yellow-100 text-yellow-800 text-center text-sm">
            ⚠️ Backend server is not running. Please start the backend server first.
          </div>
        )}
        {!isCheckingBackend && isBackendConnected && (
          <div className="mb-4 p-3 rounded bg-green-100 text-green-800 text-center text-sm">
            ✅ Server connected successfully
          </div>
        )}
        
        {error && (
          <div className="mb-4 p-3 rounded bg-red-100 text-red-700 text-center text-sm">
            ❌ {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 rounded bg-green-100 text-green-700 text-center text-sm">
            ✅ {success}
          </div>
        )}
        <Formik
          initialValues={{
            fullName: '',
            email: '',
            password: '',
            confirmPassword: '',
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setError(null);
            setSuccess(null);
            
            if (!isBackendConnected) {
              setError('Cannot register: Backend server is not running');
              setSubmitting(false);
              return;
            }

            try {
              const res = await fetch('https://earthhandart-1.onrender.com/api/users/register', {
                method: 'POST',
                headers: { 
                  'Content-Type': 'application/json',
                  'Accept': 'application/json'
                },
                body: JSON.stringify({
                  fullName: values.fullName.trim(),
                  email: values.email.trim().toLowerCase(),
                  password: values.password
                })
              });
              
              const data = await res.json();
              
              if (!res.ok) {
                if (res.status === 409) {
                  throw new Error('This email is already registered. Please use a different email or try logging in.');
                } else if (res.status === 400) {
                  throw new Error('Please check your information and try again.');
                } else {
                  throw new Error(data.message || 'Registration failed. Please try again.');
                }
              }
              
              setSuccess('🎉 Account created successfully! Redirecting to login...');
              setTimeout(() => router.push('/user-login'), 2000);
            } catch (err) {
              console.error('Registration error:', err);
              setError(err.message || 'Something went wrong. Please try again.');
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting, values, setFieldValue }) => {
            // Password strength logic
            const getStrength = (password) => {
              if (!password) return 0;
              let score = 0;
              if (password.length >= 8) score++;
              if (/[A-Z]/.test(password)) score++;
              if (/[0-9]/.test(password)) score++;
              if (/[^A-Za-z0-9]/.test(password)) score++;
              return score;
            };
            const strength = getStrength(values.password);
            const [showPassword, setShowPassword] = useState(false);
            const [showConfirm, setShowConfirm] = useState(false);
            return (
              <Form className="mt-8 space-y-6">
                <div className="rounded-md shadow-sm -space-y-px">
                  <div>
                    <label htmlFor="fullName" className="sr-only">Full Name</label>
                    <Field
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                      placeholder="Full Name"
                    />
                    <ErrorMessage name="fullName" component="p" className="text-red-500 text-xs italic mt-1 px-1" />
                  </div>
                  <div>
                    <label htmlFor="email-address" className="sr-only">Email address</label>
                    <Field
                      id="email-address"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                      placeholder="Email address"
                    />
                    <ErrorMessage name="email" component="p" className="text-red-500 text-xs italic mt-1 px-1" />
                  </div>
                  <div className="relative">
                    <label htmlFor="password" className="sr-only">Password</label>
                    <Field
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      required
                      className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                      placeholder="Password"
                    />
                    <button type="button" tabIndex={-1} onClick={() => setShowPassword(v => !v)} className="absolute right-3 top-2 text-gray-500 hover:text-gray-700 text-xs">
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                    <ErrorMessage name="password" component="p" className="text-red-500 text-xs italic mt-1 px-1" />
                    {/* Password strength meter */}
                    <div className="h-2 mt-2 w-full bg-gray-200 rounded">
                      <div
                        className={
                          strength === 0 ? '' :
                          strength === 1 ? 'bg-red-400' :
                          strength === 2 ? 'bg-yellow-400' :
                          strength === 3 ? 'bg-blue-400' :
                          'bg-green-500'
                        }
                        style={{ width: `${strength * 25}%`, height: '100%', borderRadius: 4, transition: 'width 0.3s' }}
                      />
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {strength === 0 && 'Enter a password'}
                      {strength === 1 && 'Weak'}
                      {strength === 2 && 'Fair'}
                      {strength === 3 && 'Good'}
                      {strength === 4 && 'Strong'}
                    </div>
                  </div>
                  <div className="relative">
                    <label htmlFor="confirm-password" className="sr-only">Confirm Password</label>
                    <Field
                      id="confirm-password"
                      name="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      autoComplete="new-password"
                      required
                      className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                      placeholder="Confirm Password"
                    />
                    <button type="button" tabIndex={-1} onClick={() => setShowConfirm(v => !v)} className="absolute right-3 top-2 text-gray-500 hover:text-gray-700 text-xs">
                      {showConfirm ? 'Hide' : 'Show'}
                    </button>
                    <ErrorMessage name="confirmPassword" component="p" className="text-red-500 text-xs italic mt-1 px-1" />
                  </div>
                </div>
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting || isCheckingBackend || (!isCheckingBackend && !isBackendConnected)}
                    className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#2a4365] hover:bg-[#1a365d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating Account...
                      </span>
                    ) : (
                      'Create Account'
                    )}
                  </button>
                </div>
              </Form>
            );
          }}
        </Formik>
        </div>
      </div>
      {/* Right: Illustration */}
      <div className="hidden md:flex w-1/2 h-full items-center justify-center">
        <div className="flex flex-col items-center">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
            alt="Pottery Art"
            className="object-cover h-80 w-80 rounded-full shadow-lg border-4 border-white"
          />
          <p className="mt-8 text-lg text-gray-600 max-w-xs text-center">
            "Handcrafted with love, every piece tells a story. Discover the beauty of EarthHand Art."
          </p>
        </div>
      </div>
    </div>
  );
}
