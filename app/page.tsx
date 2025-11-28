'use client';

import React, { useState } from 'react';
import { MapPin, User, Star, Shield, Clock, Navigation } from 'lucide-react';

// Tipos
interface UserType {
  id: string;
  name: string;
  email: string;
  phone: string;
  rating: number;
  trips: number;
}

interface DriverType {
  id: string;
  name: string;
  rating: number;
  distance: number;
  eta: number;
  car: string;
  plate: string;
}

interface RideType {
  id: string;
  driver: {
    id: string;
    name: string;
    rating: number;
    car: string;
    plate: string;
    phone: string;
  };
  pickup: string;
  destination: string;
  price: number;
  eta: number;
  status: 'searching' | 'arriving' | 'arrived';
}

// Simulación del Backend API
const API = {
  async login(email: string, password: string) {
    await new Promise(r => setTimeout(r, 500));
    return {
      success: true,
      user: {
        id: '1',
        name: 'María García',
        email,
        phone: '+57 300 123 4567',
        rating: 4.9,
        trips: 234
      },
      token: 'mock-jwt-token'
    };
  },

  async register(data: { name: string; email: string; password: string; phone: string }) {
    await new Promise(r => setTimeout(r, 500));
    return {
      success: true,
      user: {
        id: Math.random().toString(36).substr(2, 9),
        name: data.name,
        email: data.email,
        phone: data.phone,
        rating: 5.0,
        trips: 0
      },
      token: 'mock-jwt-token'
    };
  },

  async getNearbyDrivers(location: string): Promise<DriverType[]> {
    await new Promise(r => setTimeout(r, 800));
    return [
      { id: '1', name: 'Ana Rodríguez', rating: 4.9, distance: 0.5, eta: 3, car: 'Toyota Corolla', plate: 'ABC-123' },
      { id: '2', name: 'Laura Martínez', rating: 4.8, distance: 0.8, eta: 5, car: 'Honda Civic', plate: 'XYZ-789' },
      { id: '3', name: 'Carmen López', rating: 5.0, distance: 1.2, eta: 7, car: 'Mazda 3', plate: 'DEF-456' }
    ];
  },

  async requestRide(data: { pickup: string; destination: string; price: number; driverId: string }) {
    await new Promise(r => setTimeout(r, 1000));
    return {
      success: true,
      ride: {
        id: Math.random().toString(36).substr(2, 9),
        driver: {
          id: '1',
          name: 'Ana Rodríguez',
          rating: 4.9,
          car: 'Toyota Corolla Blanco',
          plate: 'ABC-123',
          phone: '+57 301 234 5678'
        },
        pickup: data.pickup,
        destination: data.destination,
        price: data.price,
        eta: 3,
        status: 'searching' as const
      }
    };
  },

  async calculatePrice(pickup: string, destination: string): Promise<number> {
    await new Promise(r => setTimeout(r, 300));
    const basePrice = 5000;
    const distancePrice = Math.random() * 15000 + 5000;
    return Math.round(basePrice + distancePrice);
  }
};

// Componente de Login/Registro
interface AuthScreenProps {
  onLogin: (user: UserType) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = isLogin
        ? await API.login(formData.email, formData.password)
        : await API.register(formData);

      if (result.success) {
        onLogin(result.user);
      }
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4">
            <Shield className="w-8 h-8 text-pink-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Ella Drive</h1>
          <p className="text-gray-600 mt-2">Viajes seguros, por y para mujeres</p>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 rounded-lg font-semibold transition ${isLogin ? 'bg-pink-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}
          >
            Iniciar Sesión
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 rounded-lg font-semibold transition ${!isLogin ? 'bg-pink-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}
          >
            Registrarse
          </button>
        </div>

        <div className="space-y-4">
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="Nombre completo"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Teléfono"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </>
          )}
          <input
            type="email"
            placeholder="Correo electrónico"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Contraseña"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition disabled:bg-gray-400"
          >
            {loading ? 'Cargando...' : (isLogin ? 'Iniciar Sesión' : 'Registrarse')}
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Demo: usar cualquier email y contraseña</p>
        </div>
      </div>
    </div>
  );
};

// Componente Principal de la App
interface MainAppProps {
  user: UserType;
  onLogout: () => void;
}

const MainApp: React.FC<MainAppProps> = ({ user, onLogout }) => {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [drivers, setDrivers] = useState<DriverType[]>([]);
  const [currentRide, setCurrentRide] = useState<RideType | null>(null);
  const [price, setPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<'home' | 'searching' | 'riding'>('home');

  const searchDrivers = async () => {
    if (!pickup || !destination) return;

    setLoading(true);
    setView('searching');

    const calculatedPrice = await API.calculatePrice(pickup, destination);
    setPrice(calculatedPrice);

    const nearbyDrivers = await API.getNearbyDrivers(pickup);
    setDrivers(nearbyDrivers);
    setLoading(false);
  };

  const requestRide = async (driver: DriverType) => {
    if (!price) return;

    setLoading(true);
    const ride = await API.requestRide({
      pickup,
      destination,
      price,
      driverId: driver.id
    });

    if (ride.success) {
      setCurrentRide(ride.ride);
      setView('riding');

      // Simular actualización de estado del viaje
      setTimeout(() => {
        setCurrentRide(prev => prev ? ({ ...prev, status: 'arriving' }) : null);
      }, 3000);

      setTimeout(() => {
        setCurrentRide(prev => prev ? ({ ...prev, status: 'arrived' }) : null);
      }, 6000);
    }
    setLoading(false);
  };

  const cancelRide = () => {
    setCurrentRide(null);
    setView('home');
    setPickup('');
    setDestination('');
    setDrivers([]);
    setPrice(null);
  };

  if (view === 'riding' && currentRide) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-800">Viaje en Curso</h1>
            <button onClick={onLogout} className="text-gray-600 hover:text-gray-800">
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="h-80 bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
          <div className="text-center">
            <Navigation className="w-16 h-16 text-pink-600 mx-auto mb-2 animate-pulse" />
            <p className="text-gray-700 font-semibold">
              {currentRide.status === 'searching' && 'Buscando conductora...'}
              {currentRide.status === 'arriving' && 'Conductora en camino'}
              {currentRide.status === 'arrived' && '¡Conductora ha llegado!'}
            </p>
          </div>
        </div>

        {/* Ride Info */}
        <div className="p-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-pink-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">{currentRide.driver.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{currentRide.driver.rating}</span>
                </div>
                <p className="text-sm text-gray-600">{currentRide.driver.car}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-pink-600">{currentRide.driver.plate}</p>
                {currentRide.status === 'arriving' && (
                  <p className="text-sm text-gray-600">{currentRide.eta} min</p>
                )}
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500 mt-1"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Recogida</p>
                  <p className="font-semibold">{currentRide.pickup}</p>
                </div>
              </div>
              <div className="border-l-2 border-gray-300 ml-1 h-6"></div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-pink-500 mt-1"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Destino</p>
                  <p className="font-semibold">{currentRide.destination}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-pink-50 rounded-lg">
              <span className="text-gray-700">Total a pagar</span>
              <span className="text-2xl font-bold text-pink-600">
                ${currentRide.price.toLocaleString('es-CO')}
              </span>
            </div>
          </div>

          <button
            onClick={cancelRide}
            className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
          >
            Cancelar Viaje
          </button>

          {currentRide.status === 'arrived' && (
            <button
              onClick={cancelRide}
              className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition mt-3"
            >
              Finalizar Viaje
            </button>
          )}
        </div>
      </div>
    );
  }

  if (view === 'searching') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm p-4">
          <div className="flex items-center justify-between">
            <button onClick={() => setView('home')} className="text-gray-600 hover:text-gray-800">
              ← Atrás
            </button>
            <h1 className="text-xl font-bold text-gray-800">Conductoras Disponibles</h1>
            <button onClick={onLogout} className="text-gray-600 hover:text-gray-800">
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Trip Info */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="space-y-3 mb-4">
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500 mt-1"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Recogida</p>
                  <p className="font-semibold">{pickup}</p>
                </div>
              </div>
              <div className="border-l-2 border-gray-300 ml-1 h-6"></div>
              <div className="flex items-start gap-3">
                <div className="w-3 h-3 rounded-full bg-pink-500 mt-1"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Destino</p>
                  <p className="font-semibold">{destination}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-pink-50 rounded-lg">
              <span className="text-gray-700">Precio estimado</span>
              <span className="text-2xl font-bold text-pink-600">
                ${price?.toLocaleString('es-CO')}
              </span>
            </div>
          </div>

          {/* Drivers List */}
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-pink-600 border-t-transparent mx-auto"></div>
                <p className="text-gray-600 mt-4">Buscando conductoras...</p>
              </div>
            ) : (
              drivers.map((driver) => (
                <div key={driver.id} className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center">
                      <User className="w-7 h-7 text-pink-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{driver.name}</h3>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span>{driver.rating}</span>
                        </div>
                        <span>•</span>
                        <span>{driver.car}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                        <Clock className="w-4 h-4" />
                        <span>{driver.eta} min • {driver.distance} km</span>
                      </div>
                    </div>
                    <button
                      onClick={() => requestRide(driver)}
                      className="bg-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-pink-700 transition"
                    >
                      Elegir
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-600 to-purple-600 text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Hola, {user.name.split(' ')[0]}! 👋</h1>
            <p className="text-pink-100 text-sm">¿A dónde vamos hoy?</p>
          </div>
          <button onClick={onLogout} className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition">
            <User className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
          <Shield className="w-5 h-5" />
          <div className="flex-1">
            <p className="text-sm font-semibold">Viaje Seguro</p>
            <p className="text-xs text-pink-100">100% mujeres verificadas</p>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-300 fill-current" />
            <span className="font-semibold">{user.rating}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-lg font-bold mb-4 text-gray-800">Solicitar Viaje</h2>

          <div className="space-y-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-green-500" />
              <input
                type="text"
                placeholder="Punto de recogida"
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
              />
            </div>

            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-5 h-5 text-pink-500" />
              <input
                type="text"
                placeholder="¿A dónde vas?"
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:outline-none"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <button
              onClick={searchDrivers}
              disabled={!pickup || !destination || loading}
              className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:from-pink-700 hover:to-purple-700 transition disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed shadow-lg"
            >
              Buscar Conductora
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <div className="bg-pink-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
              <Shield className="w-6 h-6 text-pink-600" />
            </div>
            <p className="text-xs font-semibold text-gray-700">Seguridad</p>
          </div>
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-xs font-semibold text-gray-700">Calidad</p>
          </div>
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <div className="bg-pink-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
              <Clock className="w-6 h-6 text-pink-600" />
            </div>
            <p className="text-xs font-semibold text-gray-700">Rápido</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// App Principal
export default function Page() {
  const [user, setUser] = useState<UserType | null>(null);

  return user ? (
    <MainApp user={user} onLogout={() => setUser(null)} />
  ) : (
    <AuthScreen onLogin={setUser} />
  );
}