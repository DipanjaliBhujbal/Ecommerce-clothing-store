import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './TopProductsChart.css';

const TopProductsChart = ({ data, height = 300 }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (data && data.length > 0) {
      const formattedData = data.map((product, index) => ({
        name: product.productName.length > 20 
          ? product.productName.substring(0, 20) + '...' 
          : product.productName,
        fullName: product.productName,
        sales: product.totalSales,
        revenue: product.revenue,
        rank: index + 1
      }));
      setChartData(formattedData);
    }
  }, [data]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-IN').format(value);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="tooltip-title">{data.fullName}</p>
          <p className="tooltip-row">
            <span className="tooltip-label">Sales:</span>
            <span className="tooltip-value">{formatNumber(data.sales)}</span>
          </p>
          <p className="tooltip-row">
            <span className="tooltip-label">Revenue:</span>
            <span className="tooltip-value">{formatCurrency(data.revenue)}</span>
          </p>
          <p className="tooltip-row">
            <span className="tooltip-label">Rank:</span>
            <span className="tooltip-value">#{data.rank}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomBar = (props) => {
    const { fill, x, y, width, height, payload } = props;
    
    // Different colors for top 3 products
    const colors = ['#f59e0b', '#eab308', '#84cc16'];
    const color = payload.rank <= 3 ? colors[payload.rank - 1] : fill;
    
    return (
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={color}
        rx={4}
      />
    );
  };

  return (
    <div className="top-products-chart">
      <ResponsiveContainer width="100%" height={height}>
        <BarChart
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 60,
          }}
          layout="horizontal"
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="name" 
            type="category"
            stroke="#6b7280"
            fontSize={12}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis 
            stroke="#6b7280"
            fontSize={12}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar 
            dataKey="revenue" 
            shape={<CustomBar />}
            name="Revenue"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TopProductsChart;
