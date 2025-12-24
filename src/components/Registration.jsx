import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../contexts/UserContext.jsx'

const _countries = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'IN', name: 'India' },
  { code: 'AU', name: 'Australia' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'JP', name: 'Japan' },
  { code: 'CN', name: 'China' },
  { code: 'BR', name: 'Brazil' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'RU', name: 'Russia' },
  { code: 'IT', name: 'Italy' },
  { code: 'ES', name: 'Spain' },
  { code: 'MX', name: 'Mexico' },
  { code: 'SG', name: 'Singapore' },
  { code: 'AE', name: 'UAE' },
  { code: 'KR', name: 'South Korea' },
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'OTHER', name: 'Other' },
];

const HandlePasswordValidation = (password1, password2) => {
  if (password1 !== password2) {
    alert("Passwords do not match!");
    return false;
  }
  return true;
};

const HandleFormSubmission = (event) => {
  event.preventDefault();
  const password1 = event.target.password1.value;
  const password2 = event.target.password2.value;
  if (!HandlePasswordValidation(password1, password2)) return;

  // Collect user data
  const user = {
    username: event.target.username.value,
    fname: event.target.fname.value,
    lname: event.target.lname.value,
    email: event.target.email.value,
    phone: event.target.phone.value,
    gender: event.target.gender.value,
    password: password1,
    country: event.target.country.value,
  };

  // Store user data in localStorage
  let users = JSON.parse(localStorage.getItem('twix_users') || '[]');
  // Check if username or email already exists
  if (users.some(u => u.username === user.username || u.email === user.email)) {
    alert('Username or email already exists!');
    return;
  }
  users.push(user);
  localStorage.setItem('twix_users', JSON.stringify(users));
  alert('Registration successful! You can now login.');
  window.location.href = '/login';
};

const _getFlagEmoji = (countryCode) => {
  return countryCode
    .toUpperCase()
    .replace(/./g, char =>
      String.fromCodePoint(127397 + char.charCodePoint())
    );
};


const musicGenres = [
  'Rock', 'Pop', 'Hip-Hop', 'Electronic', 'Jazz', 'Classical', 'Country', 'R&B', 'Reggae', 'Blues', 'Indian', 'Classic', 
];

const Registration = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    favoriteGenres: []
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useUser();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleGenreToggle = (genre) => {
    setFormData(prev => ({
      ...prev,
      favoriteGenres: prev.favoriteGenres.includes(genre)
        ? prev.favoriteGenres.filter(g => g !== genre)
        : [...prev.favoriteGenres, genre]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    const result = await register(formData);
    
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <img 
              src="/assets/images/Swaraa.jpg" 
              alt="Swaraa Logo" 
              className="h-16 w-16 rounded-full object-cover shadow-lg"
            />
            <h1 className="logo-text logo-large">Swaraa</h1>
          </div>
          <p className="text-xl font-semibold text-gray-700 mb-1">Join the Community</p>
          <p className="text-gray-600">Where Music Breathes</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="peer border border-gray-300 p-3 w-full rounded-lg bg-transparent placeholder-transparent focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Full Name"
              required
            />
            <label
              htmlFor="name"
              className="absolute left-3 -top-2.5 text-gray-600 bg-white px-1 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-blue-500"
            >
              Full Name
            </label>
          </div>

          <div className="relative">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="peer border border-gray-300 p-3 w-full rounded-lg bg-transparent placeholder-transparent focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Email"
              required
            />
            <label
              htmlFor="email"
              className="absolute left-3 -top-2.5 text-gray-600 bg-white px-1 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-blue-500"
            >
              Email Address
            </label>
          </div>

          <div className="relative">
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="peer border border-gray-300 p-3 w-full rounded-lg bg-transparent placeholder-transparent focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Password"
              required
            />
            <label
              htmlFor="password"
              className="absolute left-3 -top-2.5 text-gray-600 bg-white px-1 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-blue-500"
            >
              Password
            </label>
          </div>

          <div className="relative">
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="peer border border-gray-300 p-3 w-full rounded-lg bg-transparent placeholder-transparent focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="Confirm Password"
              required
            />
            <label
              htmlFor="confirmPassword"
              className="absolute left-3 -top-2.5 text-gray-600 bg-white px-1 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-blue-500"
            >
              Confirm Password
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Favorite Music Genres (optional)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {musicGenres.map(genre => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => handleGenreToggle(genre)}
                  className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                    formData.favoriteGenres.includes(genre)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <a href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Registration