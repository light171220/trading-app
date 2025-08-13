import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { validateForm } from '../../utils/validators';
import { VALIDATION_RULES } from '../../utils/constants';
import Button from '../ui/Button';
import Input from '../ui/Input';

const RegisterForm = () => {
  const { register, loading, error, clearError } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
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
      name: VALIDATION_RULES.name,
      email: VALIDATION_RULES.email,
      phone: VALIDATION_RULES.phone,
      password: VALIDATION_RULES.password,
      confirmPassword: {
        required: true,
        custom: (value) => value === formData.password,
        requiredMessage: 'Please confirm your password',
        customMessage: 'Passwords do not match'
      }
    };
    
    const validationErrors = validateForm(formData, validationRules);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
    } catch (error) {
      console.error('Registration failed:', error.message);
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
          Create Account
        </h2>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.875rem'
        }}>
          Start your trading journey with us today
        </p>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Input
          type="text"
          name="name"
          label="Full Name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Enter your full name"
          required
          disabled={isSubmitting}
        />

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
          type="tel"
          name="phone"
          label="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          placeholder="Enter your phone number"
          disabled={isSubmitting}
        />

        <Input
          type="password"
          name="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Create a password"
          required
          disabled={isSubmitting}
        />

        <Input
          type="password"
          name="confirmPassword"
          label="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          placeholder="Confirm your password"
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
          {loading || isSubmitting ? 'Creating Account...' : 'Create Account'}
        </Button>
      </div>

      <div style={{
        textAlign: 'center',
        marginTop: '1.5rem',
        paddingTop: '1.5rem',
        borderTop: '1px solid var(--border-color)'
      }}>
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.75rem',
          lineHeight: '1.4'
        }}>
          By creating an account, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </form>
  );
};

export default RegisterForm;