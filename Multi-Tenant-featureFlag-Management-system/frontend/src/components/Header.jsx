function Header({ user, onSignOut }) {
  return <header className="topbar"><div className="topbar-inner"><div className="brand"><span className="brand-mark">●</span>Flagboard</div><div className="user-nav"><span className="user-name">{user.name}</span><button className="button button-secondary button-small" onClick={onSignOut}>Sign out</button></div></div></header>
}

export default Header
