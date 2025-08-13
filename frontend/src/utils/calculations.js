export const calculateReturns = (currentValue, investedAmount) => {
  const returns = currentValue - investedAmount;
  const returnsPercent = investedAmount > 0 ? (returns / investedAmount) * 100 : 0;
  return { returns, returnsPercent };
};

export const calculatePortfolioValue = (holdings) => {
  return holdings.reduce((total, holding) => {
    return total + (holding.quantity * holding.currentPrice);
  }, 0);
};

export const calculateTotalInvested = (holdings) => {
  return holdings.reduce((total, holding) => {
    return total + holding.totalInvested;
  }, 0);
};

export const calculatePositionValue = (quantity, currentPrice) => {
  return quantity * currentPrice;
};

export const calculatePositionReturns = (quantity, avgPrice, currentPrice) => {
  const invested = quantity * avgPrice;
  const currentValue = quantity * currentPrice;
  return calculateReturns(currentValue, invested);
};

export const calculateTradeAmount = (quantity, price) => {
  return quantity * price;
};

export const calculateOrderTotal = (quantity, price, fees = 0) => {
  const tradeAmount = calculateTradeAmount(quantity, price);
  return tradeAmount + fees;
};

export const calculateAveragePrice = (existingQuantity, existingAvgPrice, newQuantity, newPrice) => {
  const existingValue = existingQuantity * existingAvgPrice;
  const newValue = newQuantity * newPrice;
  const totalQuantity = existingQuantity + newQuantity;
  
  if (totalQuantity === 0) return 0;
  
  return (existingValue + newValue) / totalQuantity;
};

export const calculateDayChange = (currentPrice, previousPrice) => {
  const change = currentPrice - previousPrice;
  const changePercent = previousPrice > 0 ? (change / previousPrice) * 100 : 0;
  return { change, changePercent };
};

export const calculatePortfolioAllocation = (holdings, totalValue) => {
  return holdings.map(holding => {
    const value = holding.quantity * holding.currentPrice;
    const allocation = totalValue > 0 ? (value / totalValue) * 100 : 0;
    return { ...holding, value, allocation };
  });
};

export const calculateRiskMetrics = (returns) => {
  if (!returns || returns.length === 0) return { volatility: 0, sharpeRatio: 0 };

  const mean = returns.reduce((sum, ret) => sum + ret, 0) / returns.length;
  const variance = returns.reduce((sum, ret) => sum + Math.pow(ret - mean, 2), 0) / returns.length;
  const volatility = Math.sqrt(variance);
  const sharpeRatio = volatility > 0 ? mean / volatility : 0;

  return { volatility, sharpeRatio };
};