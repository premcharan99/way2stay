import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { MOCK_RECOMMENDATIONS } from '../data/mockData';
import { Plus, MapPin } from 'lucide-react';

export const GuideDashboard = () => {
  const [recommendations, setRecommendations] = useState(MOCK_RECOMMENDATIONS);
  const [newRec, setNewRec] = useState({
    placeName: '',
    description: '',
    category: 'nature'
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setRecommendations([
      ...recommendations,
      {
        id: Math.random().toString(),
        guideId: 'current',
        placeName: newRec.placeName,
        description: newRec.description,
        category: newRec.category,
        dateAdded: new Date().toISOString().split('T')[0]
      }
    ]);
    setNewRec({ placeName: '', description: '', category: 'nature' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-secondary mb-8">Local Guide Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Add Recommendation Form */}
          <Card className="p-6 h-fit">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Plus className="text-primary" /> Add Insight
            </h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <Input 
                label="Place Name" 
                value={newRec.placeName}
                onChange={(e) => setNewRec({...newRec, placeName: e.target.value})}
                required
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white"
                  value={newRec.category}
                  onChange={(e) => setNewRec({...newRec, category: e.target.value})}
                >
                  <option value="nature">Nature</option>
                  <option value="culture">Culture</option>
                  <option value="food">Food</option>
                  <option value="adventure">Adventure</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  rows={4}
                  value={newRec.description}
                  onChange={(e) => setNewRec({...newRec, description: e.target.value})}
                  required
                />
              </div>

              <Button type="submit" className="w-full">Submit Recommendation</Button>
            </form>
          </Card>

          {/* List of Recommendations */}
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-gray-800">My Recommendations</h2>
            {recommendations.map(rec => (
              <Card key={rec.id} className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{rec.placeName}</h3>
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full uppercase">
                    {rec.category}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{rec.description}</p>
                <div className="flex items-center text-sm text-gray-400">
                  <MapPin size={14} className="mr-1" /> Added on {rec.dateAdded}
                </div>
              </Card>
            ))}
            {recommendations.length === 0 && <p className="text-gray-500">No recommendations added yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
