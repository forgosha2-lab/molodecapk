import { useAppStore } from '../store/useAppStore';
import '../styles/BottomNav.css';

type Screen = 'profile' | 'open-games' | 'private-games' | 'create-game' | 'game';

export function BottomNav() {
  const { currentScreen, setScreen } = useAppStore();

  const navItems: { id: Screen; icon: string; label: string }[] = [
    { id: 'profile', icon: '♣', label: 'Профиль' },
    { id: 'open-games', icon: '♥', label: 'Открытые' },
    { id: 'private-games', icon: '🔒', label: 'Приватные' },
    { id: 'create-game', icon: '✚', label: 'Создать игру' },
  ];

  return (
    <div className="bottom-nav">
      {navItems.map((item) => (
        <div
          key={item.id}
          className={`nav-item ${currentScreen === item.id ? 'active' : ''}`}
          onClick={() => setScreen(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
