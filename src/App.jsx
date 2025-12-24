import React from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { UserProvider } from './contexts/UserContext.jsx'
import { MusicProvider } from './contexts/MusicContext.jsx'
import { Routes, Route } from 'react-router-dom'
import Login from './components/Login.jsx'
import Registration from './components/Registration.jsx'
import ForgotPassword from './components/ForgotPassword.jsx'
import Contacts from './pages/Contacts.jsx'
import Chatbot from './components/Chatbot.jsx'
import AlbumShowcase from './pages/AlbumShowcase.jsx'
import BrowseAlbums from './pages/BrowseAlbums.jsx'
import Playlists from './pages/Playlists.jsx'
import Social from './pages/Social.jsx'
import MusicHomepage from './pages/MusicHomepage.jsx'
import MusicPlayer from './pages/Controls.jsx'

const App = () => {
  return (
    <UserProvider>
      <MusicProvider>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <Routes>
              <Route path="/registration" element={<Registration />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/" element={<MusicHomepage />} />
              <Route path='/contact' element={<Contacts />} />
              <Route path="/albums" element={<AlbumShowcase />} />
              <Route path="/browse" element={<BrowseAlbums />} />
              <Route path="/playlists" element={<Playlists />} />
              <Route path="/social" element={<Social />} />
            </Routes>
          </main>
          <Footer />
          <Chatbot />
          {/* Global Music Player Modal */}
          <MusicPlayer />
        </div>
      </MusicProvider>
    </UserProvider>
  );
}

export default App;
