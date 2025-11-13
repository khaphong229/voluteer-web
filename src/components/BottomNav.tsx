import { MapPin, Heart, Plus, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'home' | 'saved' | 'post' | 'profile';
}

export default function BottomNav({ activeTab }: BottomNavProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-3 safe-area-bottom">
      <div className="flex items-center justify-around relative">
        <NavItem
          icon={<MapPin className="w-6 h-6" />}
          label="Home"
          active={activeTab === 'home'}
        />
        <NavItem
          icon={<Heart className="w-6 h-6" />}
          label="Saved"
          active={activeTab === 'saved'}
        />

        <div className="relative -mt-8">
          <button className="w-16 h-16 bg-gradient-to-br from-vlt-primary to-vlt-primary-dark rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl transition-all transform hover:scale-110 active:scale-95">
            <Plus className="w-8 h-8 text-vlt-text-inverse stroke-[3]" />
          </button>
        </div>

        <NavItem
          icon={<User className="w-6 h-6" />}
          label="Profile"
          active={activeTab === 'profile'}
        />

        <div className="w-12"></div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active }: { icon: React.ReactNode; label: string; active: boolean }) {
  return (
    <button className="flex flex-col items-center gap-1 py-2 px-3 transition-all">
      <div className={`transition-colors ${active ? 'text-vlt-primary' : 'text-muted-foreground'}`}>
        {icon}
      </div>
      <span className={`text-xs font-medium transition-colors ${
        active ? 'text-vlt-primary' : 'text-muted-foreground'
      }`}>
        {label}
      </span>
    </button>
  );
}
