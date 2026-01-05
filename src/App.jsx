import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, MapPin, Calendar, Package, Users, DollarSign, AlertCircle, CheckCircle } from 'lucide-react';

const FarmerMarketPlatform = () => {
  const [activeTab, setActiveTab] = useState('prices');
  const [selectedCrop, setSelectedCrop] = useState('wheat');
  
  // Mock data for mandi prices
  const mandiPrices = {
    wheat: [
      { market: 'Delhi Mandi', price: 2150, distance: '45 km', trend: '+5%' },
      { market: 'Narnaund Mandi', price: 2100, distance: '5 km', trend: '+3%' },
      { market: 'Jind Mandi', price: 2180, distance: '35 km', trend: '+7%' },
      { market: 'Hisar Mandi', price: 2050, distance: '60 km', trend: '+2%' }
    ],
    rice: [
      { market: 'Delhi Mandi', price: 3200, distance: '45 km', trend: '+4%' },
      { market: 'Narnaund Mandi', price: 3150, distance: '5 km', trend: '+2%' },
      { market: 'Jind Mandi', price: 3250, distance: '35 km', trend: '+6%' }
    ]
  };

  // Historical price data
  const historicalData = [
    { month: 'Jul', price: 1950, forecast: null },
    { month: 'Aug', price: 2000, forecast: null },
    { month: 'Sep', price: 2050, forecast: null },
    { month: 'Oct', price: 2100, forecast: null },
    { month: 'Nov', price: 2120, forecast: null },
    { month: 'Dec', price: 2150, forecast: null },
    { month: 'Jan', price: null, forecast: 2200 },
    { month: 'Feb', price: null, forecast: 2250 },
    { month: 'Mar', price: null, forecast: 2280 }
  ];

  // Demand forecast data
  const demandForecast = [
    { crop: 'Wheat', current: 85, forecast: 92, change: '+7%' },
    { crop: 'Rice', current: 78, forecast: 88, change: '+10%' },
    { crop: 'Cotton', current: 65, forecast: 70, change: '+5%' },
    { crop: 'Sugarcane', current: 72, forecast: 68, change: '-4%' }
  ];

  // Traceability data
  const cropBatch = {
    id: 'BATCH-2024-001',
    crop: 'Wheat',
    quantity: '500 kg',
    farmer: 'Rajesh Kumar',
    farm: 'Green Valley Farm, Narnaund',
    planted: '2024-10-15',
    harvested: '2024-12-20',
    quality: 'Grade A',
    certification: 'Organic Certified',
    status: 'Ready for Sale'
  };

  // Direct selling opportunities
  const buyers = [
    { name: 'Fresh Grocers Ltd', demand: '2000 kg', price: 2200, location: 'Delhi' },
    { name: 'Organic Foods Co', demand: '1500 kg', price: 2250, location: 'Chandigarh' },
    { name: 'Local Retailers Group', demand: '1000 kg', price: 2180, location: 'Hisar' }
  ];

  // Storage insights
  const storageData = {
    currentStock: 3500,
    capacity: 5000,
    quality: 95,
    spoilageRisk: 'Low',
    recommendedSellDate: '2025-02-15',
    daysRemaining: 41
  };

  const getBestMarket = () => {
    const markets = mandiPrices[selectedCrop];
    const best = markets.reduce((prev, current) => 
      (current.price - (parseInt(current.distance) * 2)) > 
      (prev.price - (parseInt(prev.distance) * 2)) ? current : prev
    );
    return best;
  };

  const bestMarket = getBestMarket();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-green-800 flex items-center gap-2">
                <TrendingUp className="w-8 h-8" />
                KisanBazar - Smart Market Platform
              </h1>
              <p className="text-gray-600 mt-2">Empowering farmers with data-driven insights</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Today's Date</p>
              <p className="text-lg font-semibold text-green-700">January 5, 2025</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-6 p-2">
          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: 'prices', label: 'Live Prices', icon: DollarSign },
              { id: 'forecast', label: 'Price Forecast', icon: TrendingUp },
              { id: 'demand', label: 'Demand Trends', icon: BarChart },
              { id: 'selling', label: 'Direct Selling', icon: Users },
              { id: 'traceability', label: 'Crop Tracking', icon: Package },
              { id: 'storage', label: 'Storage Management', icon: AlertCircle }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-green-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Prices Tab */}
        {activeTab === 'prices' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Real-Time Mandi Prices</h2>
                <select
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="wheat">Wheat</option>
                  <option value="rice">Rice</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {mandiPrices[selectedCrop].map((market, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg border-2 ${
                      market === bestMarket
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">{market.market}</h3>
                        <p className="text-sm text-gray-600 flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {market.distance}
                        </p>
                      </div>
                      {market === bestMarket && (
                        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                          Best Deal
                        </span>
                      )}
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-2xl font-bold text-green-600">₹{market.price}</p>
                        <p className="text-xs text-gray-500">per quintal</p>
                      </div>
                      <span className="text-green-600 font-semibold text-sm">{market.trend}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Recommendation
                </h3>
                <p className="text-blue-900">
                  Based on price and transportation costs, <strong>{bestMarket.market}</strong> offers
                  the best net return of <strong>₹{bestMarket.price - (parseInt(bestMarket.distance) * 2)}</strong> per quintal.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Price Forecast Tab */}
        {activeTab === 'forecast' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Price Forecast - {selectedCrop}</h2>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="price" stroke="#059669" strokeWidth={3} name="Historical Price" />
                <Line type="monotone" dataKey="forecast" stroke="#3b82f6" strokeWidth={3} strokeDasharray="5 5" name="Forecasted Price" />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-bold text-yellow-800 mb-2 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Best Selling Window
              </h3>
              <p className="text-yellow-900">
                Prices are expected to peak in <strong>February-March 2025</strong>. Consider holding stock
                if storage conditions permit for a potential <strong>6-8% higher</strong> return.
              </p>
            </div>
          </div>
        )}

        {/* Demand Forecast Tab */}
        {activeTab === 'demand' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Demand Trends & Forecast</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {demandForecast.map((item, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-bold text-lg mb-3">{item.crop}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Current Demand</span>
                      <span className="font-semibold">{item.current}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${item.current}%` }}></div>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-gray-600">Forecast (3 months)</span>
                      <span className="font-semibold">{item.forecast}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: `${item.forecast}%` }}></div>
                    </div>
                    <div className={`text-right font-semibold ${
                      item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Direct Selling Tab */}
        {activeTab === 'selling' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Direct Buyer Opportunities</h2>
            <p className="text-gray-600 mb-6">Connect directly with verified buyers and eliminate middlemen</p>
            <div className="space-y-4">
              {buyers.map((buyer, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">{buyer.name}</h3>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {buyer.location}
                      </p>
                    </div>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      Verified
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-sm text-gray-600">Demand</p>
                      <p className="font-semibold text-gray-800">{buyer.demand}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Offering Price</p>
                      <p className="font-semibold text-green-600 text-lg">₹{buyer.price}/quintal</p>
                    </div>
                  </div>
                  <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    Connect with Buyer
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Traceability Tab */}
        {activeTab === 'traceability' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Crop Traceability</h2>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{cropBatch.crop}</h3>
                  <p className="text-sm text-gray-600">Batch ID: {cropBatch.id}</p>
                </div>
                <span className="bg-green-100 text-green-700 px-3 py-2 rounded-lg font-semibold">
                  {cropBatch.status}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Farmer</p>
                    <p className="font-semibold">{cropBatch.farmer}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Farm Location</p>
                    <p className="font-semibold">{cropBatch.farm}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Quantity</p>
                    <p className="font-semibold">{cropBatch.quantity}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Planted Date</p>
                    <p className="font-semibold">{cropBatch.planted}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Harvested Date</p>
                    <p className="font-semibold">{cropBatch.harvested}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Quality Grade</p>
                    <p className="font-semibold text-green-600">{cropBatch.quality}</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="font-semibold text-blue-800 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  {cropBatch.certification}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Storage Management Tab */}
        {activeTab === 'storage' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Smart Storage Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                <p className="text-sm text-blue-600 mb-1">Current Stock</p>
                <p className="text-3xl font-bold text-blue-800">{storageData.currentStock} kg</p>
                <p className="text-xs text-blue-600 mt-1">Capacity: {storageData.capacity} kg</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
                <p className="text-sm text-green-600 mb-1">Quality Score</p>
                <p className="text-3xl font-bold text-green-800">{storageData.quality}%</p>
                <p className="text-xs text-green-600 mt-1">Automated Grading</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-4">
                <p className="text-sm text-yellow-600 mb-1">Spoilage Risk</p>
                <p className="text-3xl font-bold text-yellow-800">{storageData.spoilageRisk}</p>
                <p className="text-xs text-yellow-600 mt-1">Monitoring Active</p>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
              <h3 className="font-bold text-orange-800 mb-2 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Storage Alert
              </h3>
              <p className="text-orange-900">
                Recommended to sell by <strong>{storageData.recommendedSellDate}</strong> ({storageData.daysRemaining} days remaining)
                to maintain optimal quality and minimize spoilage risk.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-bold text-gray-800 mb-3">Storage Capacity</h3>
              <div className="w-full bg-gray-200 rounded-full h-6">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-6 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                  style={{ width: `${(storageData.currentStock / storageData.capacity) * 100}%` }}
                >
                  {Math.round((storageData.currentStock / storageData.capacity) * 100)}%
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmerMarketPlatform;