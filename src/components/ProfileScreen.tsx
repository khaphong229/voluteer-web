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
    <div className="h-screen bg-vlt-bg-secondary flex flex-col">
      <div className="px-4 pt-12 pb-6 bg-card">
        <h2 className="text-2xl font-bold text-foreground mb-6">Profile</h2>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-vlt-primary to-vlt-primary-dark rounded-full flex items-center justify-center shadow-lg">
            <UserIcon className="w-10 h-10 text-vlt-text-inverse" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">Sarah Johnson</h3>
            <p className="text-vlt-text-secondary">sarah.johnson@email.com</p>
            <div className="flex items-center gap-4 mt-2">
              <div className="text-center">
                <p className="text-lg font-bold text-vlt-primary">24</p>
                <p className="text-xs text-vlt-text-secondary">Events</p>
              </div>
              <div className="w-px h-8 bg-border"></div>
              <div className="text-center">
                <p className="text-lg font-bold text-vlt-primary">156</p>
                <p className="text-xs text-vlt-text-secondary">Hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 py-6">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">My Posted Events</h4>
          <div className="space-y-3 mb-6">
            {myEvents.map((event) => (
              <div key={event.id} className="bg-card border border-border rounded-2xl p-4 hover:border-vlt-border-hover transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h5 className="font-bold text-foreground mb-1">{event.title}</h5>
                    <div className="flex items-center gap-2 text-sm text-vlt-text-secondary">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    event.status === 'upcoming'
                      ? 'bg-vlt-success-light text-vlt-success'
                      : 'bg-vlt-gray-100 text-vlt-gray-700'
                  }`}>
                    {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <span className="text-sm text-vlt-text-secondary">{event.participants} participants</span>
                  <button className="text-sm font-semibold text-vlt-primary hover:text-vlt-primary-dark flex items-center gap-1">
                    View Details
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Account</h4>
          <div className="space-y-2 mb-6">
            <MenuItem icon={<Settings className="w-5 h-5" />} label="Settings" />
            <MenuItem icon={<HelpCircle className="w-5 h-5" />} label="Help & Support" />
          </div>

          <button className="w-full py-4 bg-card border-2 border-destructive text-destructive font-semibold rounded-2xl hover:bg-vlt-error-light transition-all flex items-center justify-center gap-2">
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
    <button className="w-full flex items-center justify-between p-4 bg-card border border-border rounded-2xl hover:border-vlt-border-hover transition-all group">
      <div className="flex items-center gap-3">
        <div className="text-vlt-text-secondary group-hover:text-vlt-primary transition-colors">
          {icon}
        </div>
        <span className="font-medium text-foreground">{label}</span>
      </div>
      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-vlt-primary transition-colors" />
    </button>
  );
}
