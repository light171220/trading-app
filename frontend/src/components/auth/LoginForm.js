import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { validateForm } from '../../utils/validators';
import { VALIDATION_RULES } from '../../utils/constants';
import Button from '../ui/Button';
import Input from '../ui/Input';

const LoginForm = () => {
  const { login, loading, error, clearError } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    if (error) {
      clearError();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationRules = {
      email: VALIDATION_RULES.email,
      password: VALIDATION_RULES.password
    };
    
    const validationErrors = validateForm(formData, validationRules);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await login(formData);
    } catch (error) {
      console.error('Login failed:', error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: '600',
          color: 'var(--text-primary)',
          marginBottom: '0.5rem'
        }}>
          Welcome Back
        </h2>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.875rem'
        }}>
          Sign in to your account to continue trading
        </p>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Input
          type="email"
          name="email"
          label="Email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="Enter your email"
          required
          disabled={isSubmitting}
        />

        <Input
          type="password"
          name="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Enter your password"
          required
          disabled={isSubmitting}
        />

        <Button
          type="submit"
          variant="primary"
          size="large"
          loading={loading || isSubmitting}
          disabled={loading || isSubmitting}
          style={{ width: '100%', marginTop: '0.5rem' }}
        >
          {loading || isSubmitting ? 'Signing In...' : 'Sign In'}
        </Button>
      </div>

      <div style={{
        textAlign: 'center',
        marginTop: '1.5rem',
        paddingTop: '1.5rem',
        borderTop: '1px solid var(--border-color)'
      }}>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.875rem'
        }}>
          Demo credentials: admin@tradeapp.com / password
        </p>
      </div>
    </form>
  );
};

export default LoginForm;