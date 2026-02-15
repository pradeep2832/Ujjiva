import { useState } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  Save,
  X,
  Users,
  Calendar,
  Clock,
  BookOpen,
  BarChart3,
  Settings,
  ChevronRight,
  Lock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'psquare2026') {
      onLogin();
    } else {
      setError('Invalid password. Try again.');
    }
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24 bg-surface flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md border border-gray-200">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Access</h1>
          <p className="text-gray-500 text-sm mt-1">Enter the admin password to continue</p>
        </div>
        <form onSubmit={handleLogin}>
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(''); }}
            placeholder="Admin Password"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary mb-4"
          />
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <button
            type="submit"
            className="w-full py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary-light transition-colors"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Admin() {
  const {
    cohorts,
    slots,
    bookings,
    isAdmin,
    setIsAdmin,
    addCohort,
    updateCohort,
    deleteCohort,
    addSlot,
    deleteSlot,
    updateBookingStatus,
  } = useApp();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [showCohortForm, setShowCohortForm] = useState(false);
  const [showSlotForm, setShowSlotForm] = useState(false);
  const [editingCohort, setEditingCohort] = useState(null);

  const [cohortForm, setCohortForm] = useState({
    name: '',
    startDate: '',
    endDate: '',
    time: '',
    days: '',
    spotsTotal: 10,
    spotsFilled: 0,
    status: 'upcoming',
  });

  const [slotForm, setSlotForm] = useState({
    date: '',
    time: '',
    type: 'trial',
  });

  if (!isAdmin) {
    return <AdminLogin onLogin={() => setIsAdmin(true)} />;
  }

  const handleAddCohort = (e) => {
    e.preventDefault();
    if (editingCohort) {
      updateCohort(editingCohort, cohortForm);
      setEditingCohort(null);
    } else {
      addCohort(cohortForm);
    }
    setCohortForm({
      name: '',
      startDate: '',
      endDate: '',
      time: '',
      days: '',
      spotsTotal: 10,
      spotsFilled: 0,
      status: 'upcoming',
    });
    setShowCohortForm(false);
  };

  const handleEditCohort = (cohort) => {
    setEditingCohort(cohort.id);
    setCohortForm({ ...cohort });
    setShowCohortForm(true);
  };

  const handleAddSlot = (e) => {
    e.preventDefault();
    addSlot(slotForm);
    setSlotForm({ date: '', time: '', type: 'trial' });
    setShowSlotForm(false);
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'cohorts', label: 'Cohorts', icon: Users },
    { id: 'slots', label: 'Time Slots', icon: Calendar },
    { id: 'bookings', label: 'Bookings', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen pt-20 sm:pt-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm">Manage your coaching platform</p>
          </div>
          <button
            onClick={() => setIsAdmin(false)}
            className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Sign Out
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-56 shrink-0">
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                  <ChevronRight className="w-4 h-4 ml-auto opacity-50" />
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Dashboard */}
            {activeTab === 'dashboard' && (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: 'Total Bookings', value: bookings.length, color: 'bg-primary' },
                    { label: 'Active Cohorts', value: cohorts.filter((c) => c.status === 'enrolling').length, color: 'bg-success' },
                    { label: 'Available Slots', value: slots.length, color: 'bg-accent' },
                    {
                      label: 'Revenue',
                      value: `$${bookings.reduce((sum, b) => sum + (b.amount || 0), 0).toLocaleString()}`,
                      color: 'bg-purple-600',
                    },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-5 border border-gray-200">
                      <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Recent Bookings</h3>
                  {bookings.length === 0 ? (
                    <p className="text-gray-500 text-sm">No bookings yet.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left text-gray-500 border-b">
                            <th className="pb-3 font-medium">Name</th>
                            <th className="pb-3 font-medium">Program</th>
                            <th className="pb-3 font-medium">Email</th>
                            <th className="pb-3 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {bookings.slice(0, 10).map((b) => (
                            <tr key={b.id}>
                              <td className="py-3 font-medium text-gray-900">{b.name}</td>
                              <td className="py-3 text-gray-600">{b.program}</td>
                              <td className="py-3 text-gray-600">{b.email}</td>
                              <td className="py-3">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  b.status === 'confirmed'
                                    ? 'bg-success/10 text-success'
                                    : 'bg-yellow-100 text-yellow-700'
                                }`}>
                                  {b.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Cohorts Management */}
            {activeTab === 'cohorts' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Manage Cohorts</h2>
                  <button
                    onClick={() => {
                      setEditingCohort(null);
                      setCohortForm({
                        name: '',
                        startDate: '',
                        endDate: '',
                        time: '',
                        days: '',
                        spotsTotal: 10,
                        spotsFilled: 0,
                        status: 'upcoming',
                      });
                      setShowCohortForm(true);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Cohort
                  </button>
                </div>

                {showCohortForm && (
                  <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">
                        {editingCohort ? 'Edit Cohort' : 'New Cohort'}
                      </h3>
                      <button onClick={() => setShowCohortForm(false)} className="text-gray-400 hover:text-gray-600">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <form onSubmit={handleAddCohort} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cohort Name</label>
                        <input
                          type="text"
                          value={cohortForm.name}
                          onChange={(e) => setCohortForm({ ...cohortForm, name: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                          placeholder="e.g., Cohort #4 — Cloud Architecture"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                        <input
                          type="date"
                          value={cohortForm.startDate}
                          onChange={(e) => setCohortForm({ ...cohortForm, startDate: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                        <input
                          type="date"
                          value={cohortForm.endDate}
                          onChange={(e) => setCohortForm({ ...cohortForm, endDate: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                        <input
                          type="text"
                          value={cohortForm.time}
                          onChange={(e) => setCohortForm({ ...cohortForm, time: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                          placeholder="e.g., 7:00 PM - 8:30 PM EST"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Days</label>
                        <input
                          type="text"
                          value={cohortForm.days}
                          onChange={(e) => setCohortForm({ ...cohortForm, days: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                          placeholder="e.g., Mon, Wed, Fri"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Total Spots</label>
                        <input
                          type="number"
                          value={cohortForm.spotsTotal}
                          onChange={(e) => setCohortForm({ ...cohortForm, spotsTotal: parseInt(e.target.value) || 10 })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                          min="1"
                          max="20"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                          value={cohortForm.status}
                          onChange={(e) => setCohortForm({ ...cohortForm, status: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        >
                          <option value="upcoming">Upcoming</option>
                          <option value="enrolling">Enrolling</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2 flex gap-3 justify-end">
                        <button
                          type="button"
                          onClick={() => setShowCohortForm(false)}
                          className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light"
                        >
                          <Save className="w-4 h-4" />
                          {editingCohort ? 'Update' : 'Create'} Cohort
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="space-y-4">
                  {cohorts.map((cohort) => (
                    <div key={cohort.id} className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900 truncate">{cohort.name}</h3>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            cohort.status === 'enrolling' ? 'bg-success/10 text-success' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {cohort.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          {cohort.startDate} to {cohort.endDate} | {cohort.days} | {cohort.time}
                        </p>
                        <p className="text-sm text-gray-500">
                          {cohort.spotsFilled}/{cohort.spotsTotal} enrolled
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditCohort(cohort)}
                          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-primary bg-primary/5 rounded-lg hover:bg-primary/10"
                        >
                          <Edit3 className="w-3 h-3" />
                          Edit
                        </button>
                        <button
                          onClick={() => deleteCohort(cohort.id)}
                          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Time Slots Management */}
            {activeTab === 'slots' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Manage Time Slots</h2>
                  <button
                    onClick={() => setShowSlotForm(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Slot
                  </button>
                </div>

                {showSlotForm && (
                  <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">New Time Slot</h3>
                      <button onClick={() => setShowSlotForm(false)} className="text-gray-400 hover:text-gray-600">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <form onSubmit={handleAddSlot} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <input
                          type="date"
                          value={slotForm.date}
                          onChange={(e) => setSlotForm({ ...slotForm, date: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                        <input
                          type="text"
                          value={slotForm.time}
                          onChange={(e) => setSlotForm({ ...slotForm, time: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                          placeholder="e.g., 10:00 AM EST"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                        <select
                          value={slotForm.type}
                          onChange={(e) => setSlotForm({ ...slotForm, type: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        >
                          <option value="trial">Trial Session</option>
                          <option value="1:1">1:1 Coaching</option>
                        </select>
                      </div>
                      <div className="sm:col-span-3 flex gap-3 justify-end">
                        <button
                          type="button"
                          onClick={() => setShowSlotForm(false)}
                          className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light"
                        >
                          <Save className="w-4 h-4" />
                          Add Slot
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 text-left">
                          <th className="p-4 font-medium text-gray-500">Date</th>
                          <th className="p-4 font-medium text-gray-500">Time</th>
                          <th className="p-4 font-medium text-gray-500">Type</th>
                          <th className="p-4 font-medium text-gray-500">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {slots.map((slot) => (
                          <tr key={slot.id} className="hover:bg-gray-50">
                            <td className="p-4 text-gray-900">
                              {new Date(slot.date).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </td>
                            <td className="p-4 text-gray-600">{slot.time}</td>
                            <td className="p-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                slot.type === 'trial' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent-dark'
                              }`}>
                                {slot.type === 'trial' ? 'Trial' : '1:1'}
                              </span>
                            </td>
                            <td className="p-4">
                              <button
                                onClick={() => deleteSlot(slot.id)}
                                className="text-red-500 hover:text-red-700 text-xs font-medium"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Bookings */}
            {activeTab === 'bookings' && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-6">All Bookings</h2>
                {bookings.length === 0 ? (
                  <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                    <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No bookings yet. They will appear here when clients book sessions.</p>
                  </div>
                ) : (
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-gray-50 text-left">
                            <th className="p-4 font-medium text-gray-500">Name</th>
                            <th className="p-4 font-medium text-gray-500">Email</th>
                            <th className="p-4 font-medium text-gray-500">Program</th>
                            <th className="p-4 font-medium text-gray-500">Role</th>
                            <th className="p-4 font-medium text-gray-500">Amount</th>
                            <th className="p-4 font-medium text-gray-500">Status</th>
                            <th className="p-4 font-medium text-gray-500">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {bookings.map((b) => (
                            <tr key={b.id} className="hover:bg-gray-50">
                              <td className="p-4 font-medium text-gray-900">{b.name}</td>
                              <td className="p-4 text-gray-600">{b.email}</td>
                              <td className="p-4 text-gray-600">{b.program}</td>
                              <td className="p-4 text-gray-600">{b.currentRole}</td>
                              <td className="p-4 font-medium text-gray-900">${b.amount}</td>
                              <td className="p-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  b.status === 'confirmed'
                                    ? 'bg-success/10 text-success'
                                    : b.status === 'cancelled'
                                    ? 'bg-red-50 text-red-600'
                                    : 'bg-yellow-100 text-yellow-700'
                                }`}>
                                  {b.status}
                                </span>
                              </td>
                              <td className="p-4">
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => updateBookingStatus(b.id, 'confirmed')}
                                    className="text-success hover:underline text-xs"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    onClick={() => updateBookingStatus(b.id, 'cancelled')}
                                    className="text-red-500 hover:underline text-xs"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Settings */}
            {activeTab === 'settings' && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Settings</h2>
                <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Payment Link</h3>
                    <p className="text-sm text-gray-500 mb-2">
                      This is your Chase payment link that clients use to complete payments.
                    </p>
                    <input
                      type="text"
                      value={CHASE_PAYMENT_LINK}
                      readOnly
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-600"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Business Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Business Name:</span>
                        <p className="font-medium text-gray-900">Psquare LLC</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Platform:</span>
                        <p className="font-medium text-gray-900">Ujjiva</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Contact:</span>
                        <p className="font-medium text-gray-900">contact@psquarellc.com</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Admin Password:</span>
                        <p className="font-medium text-gray-900">psquare2026</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const CHASE_PAYMENT_LINK = 'https://commerce.cashnet.com/psquarellc';
