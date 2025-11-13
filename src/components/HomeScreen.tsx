'use client'

import { Search, SlidersHorizontal, MapPin, Calendar, Users, Heart, Flame } from 'lucide-react';
import { useState } from 'react';
import BottomNav from './BottomNav';

const mockEvents = [
  {
    id: 1,
    title: 'Beach Cleanup Drive',
    category: 'Environment',
    date: 'Sat, Nov 16',
    time: '9:00 AM',
    location: 'Venice Beach',
    registered: 18,
    total: 20,
    urgent: true,
    saved: false
  },
  {
    id: 2,
    title: 'Food Bank Volunteer',
    category: 'Community',
    date: 'Sun, Nov 17',
    time: '2:00 PM',
    location: 'Downtown Center',
    registered: 12,
    total: 15,
    urgent: false,
    saved: true
  },
  {
    id: 3,
    title: 'Animal Shelter Help',
    category: 'Animals',
    date: 'Mon, Nov 18',
    time: '10:00 AM',
    location: 'West LA Shelter',
    registered: 8,
    total: 10,
    urgent: false,
    saved: false
  },
  {
    id: 4,
    title: 'Tree Planting Event',
    category: 'Environment',
    date: 'Sat, Nov 23',
    time: '8:00 AM',
    location: 'Griffith Park',
    registered: 35,
    total: 40,
    urgent: false,
    saved: false
  }
];

export default function HomeScreen() {
  const [activeView, setActiveView] = useState<'map' | 'list'>('map');
  const [sheetExpanded, setSheetExpanded] = useState(false);

  return (
    <div className="h-screen bg-white flex flex-col relative">
      <div className="px-4 pt-12 pb-4 bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Discover</h2>

        <div className="flex gap-3 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search opportunities..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
            />
          </div>
          <button className="w-12 h-12 bg-gray-50 border border-gray-200 rounded-2xl flex items-center justify-center hover:bg-gray-100 transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveView('map')}
            className={`flex-1 py-2.5 rounded-xl font-semibold transition-all ${
              activeView === 'map'
                ? 'bg-yellow-400 text-white shadow-md'
                : 'bg-gray-50 text-gray-600'
            }`}
          >
            Map View
          </button>
          <button
            onClick={() => setActiveView('list')}
            className={`flex-1 py-2.5 rounded-xl font-semibold transition-all ${
              activeView === 'list'
                ? 'bg-yellow-400 text-white shadow-md'
                : 'bg-gray-50 text-gray-600'
            }`}
          >
            List View
          </button>
        </div>
      </div>

      <div className="flex-1 relative">
        {activeView === 'map' ? (
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-green-50 relative overflow-hidden">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d1d5db' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}></div>

            <div className="absolute top-1/4 left-1/4 w-12 h-12 bg-red-500 rounded-full shadow-lg flex items-center justify-center animate-pulse">
              <MapPin className="w-6 h-6 text-white fill-white" />
            </div>
            <div className="absolute top-1/3 right-1/3 w-10 h-10 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white fill-white" />
            </div>
            <div className="absolute bottom-1/3 left-1/3 w-10 h-10 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white fill-white" />
            </div>
            <div className="absolute top-1/2 right-1/4 w-10 h-10 bg-yellow-400 rounded-full shadow-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white fill-white" />
            </div>
            <div className="absolute bottom-1/4 right-1/3 w-12 h-12 bg-red-500 rounded-full shadow-lg flex items-center justify-center animate-pulse">
              <MapPin className="w-6 h-6 text-white fill-white" />
            </div>

            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">Standard</span>
              </div>
              <div className="w-px h-4 bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-700">Urgent</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-full overflow-y-auto px-4 pb-24">
            <div className="space-y-3 py-4">
              {mockEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        )}

        {activeView === 'map' && (
          <div
            className={`absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl transition-all duration-300 ${
              sheetExpanded ? 'h-[70%]' : 'h-[35%]'
            }`}
          >
            <div
              className="w-full pt-3 pb-4 flex justify-center cursor-pointer"
              onClick={() => setSheetExpanded(!sheetExpanded)}
            >
              <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
            </div>

            <div className="px-4 pb-4">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Nearby Opportunities ({mockEvents.length})
              </h3>
            </div>

            <div className="overflow-y-auto px-4 pb-24" style={{ maxHeight: sheetExpanded ? 'calc(70vh - 120px)' : 'calc(35vh - 100px)' }}>
              <div className="space-y-3">
                {mockEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <BottomNav activeTab="home" />
    </div>
  );
}

function EventCard({ event }: { event: typeof mockEvents[0] }) {
  const categoryColors: Record<string, string> = {
    Environment: 'bg-green-100 text-green-700',
    Community: 'bg-blue-100 text-blue-700',
    Animals: 'bg-purple-100 text-purple-700',
  };

  return (
    <div className="bg-white border-2 border-gray-100 rounded-2xl p-4 hover:border-yellow-400 transition-all shadow-sm hover:shadow-md">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[event.category]}`}>
              {event.category}
            </span>
            {event.urgent && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 flex items-center gap-1 animate-pulse">
                <Flame className="w-3 h-3" />
                Urgent
              </span>
            )}
          </div>
          <h4 className="text-lg font-bold text-gray-900 mb-1">{event.title}</h4>
        </div>
        <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
          <Heart className={`w-5 h-5 ${event.saved ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
        </button>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>{event.date} • {event.time}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Users className="w-4 h-4" />
          <span>{event.registered}/{event.total} registered</span>
        </div>
      </div>

      <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]">
        Register Now
      </button>
    </div>
  );
}
