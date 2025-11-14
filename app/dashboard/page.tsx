'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
  _id: string;
  fullname: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
}

export default function UserDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserProfile = async () => {
    try {
      const res = await fetch('https://authbackend-nne3.onrender.com/api/v1/users/me', {
        method: 'GET',
        credentials: 'include', 
      });

      
      if (!res.ok) {
      
        throw new Error(res.statusText || `Failed to fetch user profile: ${res.status}`);
      }
      const data = await res.json();
      console.log(data);
      setUser(data.data); 
    } catch (err) {
      console.error(err);
      router.push('/auth/login'); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('https://authbackend-nne3.onrender.com/api/v1/users/logout', {
        method: 'POST',
        credentials: 'include',
        keepalive: true,
      });
    } catch (err) {
      console.error(err);
    } finally {
      router.push('/');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
            <div className="flex items-center space-x-4">
              {user.role === 'admin' && (
                <Link
                  href="/dashboard/admin"
                  className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
                >
                  Admin Panel
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome back, {user.fullname}!
            </h2>
            <p className="text-gray-600">You're logged in and ready to go.</p>
          </div>

          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600 font-medium">Full Name:</span>
                <span className="text-gray-900">{user.fullname}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600 font-medium">Username:</span>
                <span className="text-gray-900">{user.username}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-600 font-medium">Email:</span>
                <span className="text-gray-900">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 font-medium">Role:</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    user.role === 'admin'
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-green-100 text-green-800'
                  }`}
                >
                  {user.role === 'admin' ? 'Administrator' : 'User'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
