//src\components\Auth.jsx
import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { toast } from 'sonner';

export const LoginForm = ({ onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target);
    const credentials = Object.fromEntries(formData);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/auth/${isLogin ? 'login' : 'register'}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        toast.success(isLogin ? 'Welcome back!' : 'Account created!');
        onSuccess?.();
      } else {
        throw new Error(data.message || 'Authentication failed');
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="max-w-md p-6 mx-auto">
      <h2 className="mb-6 text-2xl font-bold text-center font-heading">
        {isLogin ? 'Welcome Back' : 'Create Account'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <Input
            name="username"
            placeholder="Username"
            required
            disabled={isLoading}
          />
        )}
        <Input
          name="email"
          type="email"
          placeholder="Email"
          required
          disabled={isLoading}
        />
        <Input
          name="password"
          type="password"
          placeholder="Password"
          required
          disabled={isLoading}
        />
        
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
        </Button>
      </form>

      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={() => setIsLogin(!isLogin)}
          className="text-sm text-primary hover:underline"
        >
          {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
        </button>
      </div>

      {/* Social Login Buttons */}
      <div className="mt-6 space-y-3">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            window.location.href = `${import.meta.env.VITE_API_BASE_URL}/api/auth/google`;
          }}
        >
          Continue with Google
        </Button>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            window.location.href = `${import.meta.env.VITE_API_BASE_URL}/api/auth/facebook`;
          }}
        >
          Continue with Facebook
        </Button>
      </div>
    </Card>
  );
};