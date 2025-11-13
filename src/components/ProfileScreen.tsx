import { Settings, HelpCircle, Calendar, LogOut, ChevronRight, User as UserIcon } from 'lucide-react';
import BottomNav from './BottomNav';

const myEvents = [
  {
    id: 1,
    title: 'Beach Cleanup Drive',
    date: 'Nov 16, 2024',
    participants: 18,
    status: 'upcoming'
  },
  {
    id: 2,
    title: 'Community Garden Day',
    date: 'Nov 10, 2024',
    participants: 25,
    status: 'completed'
  }
];

export default function ProfileScreen() {
  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      <div className="px-4 pt-12 pb-6 bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile</h2>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
            <UserIcon className="w-10 h-10 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Sarah Johnson</h3>
            <p className="text-gray-600">sarah.johnson@email.com</p>
            <div className="flex items-center gap-4 mt-2">
              <div className="text-center">
                <p className="text-lg font-bold text-yellow-500">24</p>
                <p className="text-xs text-gray-600">Events</p>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="text-center">
                <p className="text-lg font-bold text-yellow-500">156</p>
                <p className="text-xs text-gray-600">Hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 py-6">
          <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">My Posted Events</h4>
          <div className="space-y-3 mb-6">
            {myEvents.map((event) => (
              <div key={event.id} className="bg-white border border-gray-200 rounded-2xl p-4 hover:border-yellow-400 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h5 className="font-bold text-gray-900 mb-1">{event.title}</h5>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    event.status === 'upcoming'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <span className="text-sm text-gray-600">{event.participants} participants</span>
                  <button className="text-sm font-semibold text-yellow-500 hover:text-yellow-600 flex items-center gap-1">
                    View Details
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Account</h4>
          <div className="space-y-2 mb-6">
            <MenuItem icon={<Settings className="w-5 h-5" />} label="Settings" />
            <MenuItem icon={<HelpCircle className="w-5 h-5" />} label="Help & Support" />
          </div>

          <button className="w-full py-4 bg-white border-2 border-red-500 text-red-500 font-semibold rounded-2xl hover:bg-red-50 transition-all flex items-center justify-center gap-2">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      <BottomNav activeTab="profile" />
    </div>
  );
}

function MenuItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="w-full flex items-center justify-between p-4 bg-white border border-gray-200 rounded-2xl hover:border-yellow-400 transition-all group">
      <div className="flex items-center gap-3">
        <div className="text-gray-600 group-hover:text-yellow-500 transition-colors">
          {icon}
        </div>
        <span className="font-medium text-gray-900">{label}</span>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-yellow-500 transition-colors" />
    </button>
  );
}
