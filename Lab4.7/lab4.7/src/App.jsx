
import './App.css'
function ProfileIcon({ user }) {
  return (
    <div>
      👤 {user} 👤
    </div>
  );
}
function Header({ user }) {
  return (
    <header>
      <ProfileIcon user={user}/>
    </header>
  )
}
function App() {
  const user = "My name is Johny";
  return (
    <Header user={user}/>
  );
}

export default App
