import React, { useState, useEffect } from 'react';
import { portfolioService } from '../../services/portfolioService';
import { validateForm } from '../../utils/validators';
import { VALIDATION_RULES } from '../../utils/constants';
import { calculateOrderTotal } from '../../utils/calculations';
import { formatCurrency } from '../../utils/formatters';
import Button from '../ui/Button';
import Input from '../ui/Input';

const TradeForm = ({ stock, type, user, onOrderUpdate, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    quantity: 1,
    orderType: 'MARKET'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const orderTotal = calculateOrderTotal(formData.quantity, stock.price);
  const isBuy = type === 'BUY';
  const canAfford = isBuy ? user.balance >= orderTotal : true;
  const hasValidQuantity = formData.quantity > 0;

  useEffect(() => {
    const orderData = {
      stock: stock,
      quantity: formData.quantity,
      price: stock.price,
      total: orderTotal,
      type: type
    };
    onOrderUpdate(orderData);
  }, [formData.quantity, stock, type, orderTotal, onOrderUpdate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 0 : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationRules = {
      quantity: {
        ...VALIDATION_RULES.quantity,
        custom: (value) => {
          if (isBuy) {
            return user.balance >= calculateOrderTotal(value, stock.price);
          }
          return true; // For sell, we'd check holdings here
        },
        customMessage: isBuy ? 'Insufficient funds for this order' : 'Insufficient shares to sell'
      }
    };
    
    const validationErrors = validateForm(formData, validationRules);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      
      const tradeData = {
        stockId: stock.id,
        quantity: formData.quantity,
        price: stock.price,
        orderType: formData.orderType
      };

      if (isBuy) {
        await portfolioService.buyStock(tradeData);
      } else {
        await portfolioService.sellStock(tradeData);
      }

      onSuccess();
    } catch (error) {
      setErrors({
        submit: error.response?.data?.message || `Failed to ${type.toLowerCase()} stock`
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {errors.submit && (
        <div className="alert alert-danger">
          {errors.submit}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Input
          type="number"
          name="quantity"
          label="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          error={errors.quantity}
          placeholder="Enter quantity"
          min="1"
          required
        />

        <div className="input-group">
          <label className="input-label">Order Type</label>
          <select
            name="orderType"
            value={formData.orderType}
            onChange={handleChange}
            className="input-field"
          >
            <option value="MARKET">Market Order</option>
            <option value="LIMIT">Limit Order</option>
          </select>
        </div>

        <div style={{
          padding: '1rem',
          backgroundColor: isBuy ? 'var(--success-light)' : 'var(--danger-light)',
          borderRadius: 'var(--border-radius)',
          border: `1px solid ${isBuy ? 'var(--success)' : 'var(--danger)'}`
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.875rem',
            marginBottom: '0.5rem'
          }}>
            <span>Estimated Total:</span>
            <span style={{ fontWeight: '600' }}>
              {formatCurrency(orderTotal)}
            </span>
          </div>
          
          {isBuy && (
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.875rem',
              color: 'var(--text-secondary)'
            }}>
              <span>Available Balance:</span>
              <span>{formatCurrency(user.balance)}</span>
            </div>
          )}
        </div>

        <div style={{
          display: 'flex',
          gap: '1rem',
          marginTop: '1rem'
        }}>
          <Button
            variant="ghost"
            onClick={onCancel}
            style={{ flex: 1 }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant={isBuy ? 'success' : 'danger'}
            loading={loading}
            disabled={!canAfford || !hasValidQuantity}
            style={{ flex: 1 }}
          >
            {loading ? 
              `${isBuy ? 'Buying' : 'Selling'}...` : 
              `${isBuy ? 'Buy' : 'Sell'} ${stock.symbol}`
            }
          </Button>
        </div>
      </div>
    </form>
  );
};

export default TradeForm;