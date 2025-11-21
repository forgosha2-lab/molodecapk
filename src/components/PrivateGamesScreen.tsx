import '../styles/PrivateGamesScreen.css';

export function PrivateGamesScreen() {
  return (
    <div className="private-games-screen">
      <div className="header">
        <h1 className="header-title">Приватные игры</h1>
      </div>

      <div className="empty-state">
        <div className="empty-icon">🔒</div>
        <h2 className="empty-title">Нет приватных игр</h2>
        <p className="empty-text">
          Создайте приватную игру или присоединяйтесь по коду приглашения
        </p>
      </div>
    </div>
  );
}
