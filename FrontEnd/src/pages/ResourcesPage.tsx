import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Play, Pause, Download, Search, Filter, BookOpen, Video, Music } from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  type: 'video' | 'audio' | 'article' | 'pdf';
  description: string;
  duration?: string;
  thumbnail: string;
  category: string;
}

const ResourcesPage: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isPlaying, setIsPlaying] = useState<string | null>(null);

  const resources: Resource[] = [
    {
      id: '1',
      title: 'Understanding Anxiety',
      type: 'video',
      description: 'Learn about anxiety symptoms and coping mechanisms',
      duration: '15:30',
      thumbnail: 'https://images.pexels.com/photos/3846508/pexels-photo-3846508.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
      category: 'anxiety'
    },
    {
      id: '2',
      title: 'Relaxation Meditation',
      type: 'audio',
      description: 'Guided meditation for stress relief and relaxation',
      duration: '20:00',
      thumbnail: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
      category: 'relaxation'
    },
    {
      id: '3',
      title: 'Dealing with Academic Pressure',
      type: 'article',
      description: 'Strategies for managing study stress and academic expectations',
      thumbnail: 'https://images.pexels.com/photos/1181534/pexels-photo-1181534.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
      category: 'academic'
    },
    {
      id: '4',
      title: 'Mental Health Toolkit',
      type: 'pdf',
      description: 'Comprehensive guide with worksheets and exercises',
      thumbnail: 'https://images.pexels.com/photos/1329297/pexels-photo-1329297.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
      category: 'general'
    },
    {
      id: '5',
      title: 'Sleep Hygiene Guide',
      type: 'video',
      description: 'Improve your sleep quality with these proven techniques',
      duration: '12:45',
      thumbnail: 'https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
      category: 'wellness'
    },
    {
      id: '6',
      title: 'Calming Nature Sounds',
      type: 'audio',
      description: 'Peaceful sounds to help you relax and focus',
      duration: '30:00',
      thumbnail: 'https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=400&h=225&fit=crop',
      category: 'relaxation'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Resources' },
    { id: 'video', label: 'Videos' },
    { id: 'audio', label: 'Audio' },
    { id: 'article', label: 'Articles' },
    { id: 'pdf', label: 'Downloads' }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'all' || resource.type === activeTab;
    return matchesSearch && matchesTab;
  });

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'audio': return Music;
      case 'article': return BookOpen;
      case 'pdf': return Download;
      default: return BookOpen;
    }
  };

  const handlePlay = (resourceId: string) => {
    setIsPlaying(isPlaying === resourceId ? null : resourceId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mental Health Resources
          </h1>
          <p className="text-lg text-gray-600">
            Explore videos, audio guides, articles, and downloadable resources
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map((resource) => {
            const Icon = getResourceIcon(resource.type);
            return (
              <div
                key={resource.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={resource.thumbnail}
                    alt={resource.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                    {(resource.type === 'video' || resource.type === 'audio') && (
                      <button
                        onClick={() => handlePlay(resource.id)}
                        className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-200 transform hover:scale-110"
                      >
                        {isPlaying === resource.id ? (
                          <Pause size={24} className="text-gray-800" />
                        ) : (
                          <Play size={24} className="text-gray-800 ml-1" />
                        )}
                      </button>
                    )}
                    {resource.type === 'pdf' && (
                      <button className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-200 transform hover:scale-110">
                        <Download size={24} className="text-gray-800" />
                      </button>
                    )}
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${
                      resource.type === 'video' ? 'bg-red-500' :
                      resource.type === 'audio' ? 'bg-green-500' :
                      resource.type === 'article' ? 'bg-blue-500' : 'bg-purple-500'
                    }`}>
                      <Icon size={12} className="mr-1" />
                      {resource.type.toUpperCase()}
                    </span>
                  </div>
                  {resource.duration && (
                    <div className="absolute bottom-4 right-4">
                      <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                        {resource.duration}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 mb-4">{resource.description}</p>
                  <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    {resource.type === 'pdf' ? 'Download' : 'View'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;