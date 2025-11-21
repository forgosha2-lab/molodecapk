import { useAppStore } from '../store/useAppStore';
import '../styles/ProfileScreen.css';

export function ProfileScreen() {
  const { balance, playerName } = useAppStore();

  const formatBalance = (value: number): string => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
    return `${value}`;
  };

  return (
    <div className="profile-screen">
      <div className="profile-header">
        <h1 className="profile-title">Профиль</h1>
      </div>

      <div className="profile-content">
        <div className="profile-avatar">
          <div className="avatar-circle">
            <span className="avatar-icon">♣</span>
          </div>
        </div>

        <div className="profile-info">
          <h2 className="profile-name">{playerName}</h2>
          <div className="profile-balance">
            <span className="balance-label">Баланс:</span>
            <span className="balance-value">{formatBalance(balance)} 💵</span>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-card">
            <div className="stat-value">0</div>
            <div className="stat-label">Игр сыграно</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">0</div>
            <div className="stat-label">Побед</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">0%</div>
            <div className="stat-label">Винрейт</div>
          </div>
        </div>

        <div className="profile-actions">
          <button className="profile-button">История игр</button>
          <button className="profile-button">Достижения</button>
          <button className="profile-button">Настройки</button>
        </div>
      </div>
    </div>
  );
}
