import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  CheckCircle,
  Clock,
  XCircle,
  Search,
  Download,
  Plus,
  Mail,
  MessageSquare,
  LayoutDashboard } from
'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer } from
'recharts';
import { mockGuests } from '../utils/mockData';
import { Guest } from '../utils/types';
export function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  // Analytics Calculations
  const totalInvited =
  mockGuests.length +
  mockGuests.reduce((acc, g) => acc + g.allowedPlusOnes, 0);
  const confirmedGuests = mockGuests.filter((g) => g.status === 'confirmed');
  const totalConfirmed =
  confirmedGuests.length +
  confirmedGuests.reduce((acc, g) => acc + g.plusOnes.length, 0);
  const declinedGuests = mockGuests.filter((g) => g.status === 'declined');
  const pendingGuests = mockGuests.filter((g) => g.status === 'pending');
  // Chart Data
  const attendanceData = [
  {
    name: 'Confirmed',
    value: totalConfirmed,
    color: '#7BA87B'
  },
  {
    name: 'Pending',
    value:
    pendingGuests.length +
    pendingGuests.reduce((acc, g) => acc + g.allowedPlusOnes, 0),
    color: '#C9A96E'
  },
  {
    name: 'Declined',
    value:
    declinedGuests.length +
    declinedGuests.reduce((acc, g) => acc + g.allowedPlusOnes, 0),
    color: '#C47070'
  }];

  // Calculate meal totals including plus ones
  const mealCounts: Record<string, number> = {};
  confirmedGuests.forEach((g) => {
    if (g.mealChoice) {
      mealCounts[g.mealChoice] = (mealCounts[g.mealChoice] || 0) + 1;
    }
    g.plusOnes.forEach((p) => {
      if (p.mealChoice) {
        mealCounts[p.mealChoice] = (mealCounts[p.mealChoice] || 0) + 1;
      }
    });
  });
  const mealData = Object.keys(mealCounts).map((key) => ({
    name: key.replace(' ', '\n'),
    count: mealCounts[key]
  }));
  // Filter Guests for Table
  const filteredGuests = mockGuests.filter((guest) => {
    const matchesSearch =
    guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guest.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
    statusFilter === 'all' || guest.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-medium flex items-center gap-1 w-fit">
            <CheckCircle size={12} /> Confirmed
          </span>);

      case 'declined':
        return (
          <span className="px-3 py-1 bg-error/10 text-error rounded-full text-xs font-medium flex items-center gap-1 w-fit">
            <XCircle size={12} /> Declined
          </span>);

      default:
        return (
          <span className="px-3 py-1 bg-champagne/10 text-champagne-dark rounded-full text-xs font-medium flex items-center gap-1 w-fit">
            <Clock size={12} /> Pending
          </span>);

    }
  };
  return (
    <div className="min-h-screen pt-28 pb-24 bg-cream-light">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-serif text-charcoal">
              Admin Dashboard
            </h1>
            <p className="text-muted">
              Manage guests, track RSVPs, and plan seating.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/admin/seating"
              className="px-4 py-2 bg-white border border-champagne/30 text-charcoal rounded-lg hover:bg-champagne/5 transition-colors flex items-center gap-2 text-sm font-medium shadow-sm">
              
              <LayoutDashboard size={16} /> Seating Planner
            </Link>
            <button className="px-4 py-2 bg-charcoal text-white rounded-lg hover:bg-charcoal-light transition-colors flex items-center gap-2 text-sm font-medium shadow-sm">
              <Download size={16} /> Export CSV
            </button>
          </div>
        </div>

        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
          {
            label: 'Total Invited',
            value: totalInvited,
            icon: Users,
            color: 'text-charcoal'
          },
          {
            label: 'Confirmed',
            value: totalConfirmed,
            icon: CheckCircle,
            color: 'text-success'
          },
          {
            label: 'Pending',
            value: pendingGuests.length,
            icon: Clock,
            color: 'text-champagne-dark'
          },
          {
            label: 'Declined',
            value: declinedGuests.length,
            icon: XCircle,
            color: 'text-error'
          }].
          map((stat, i) =>
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: i * 0.1
            }}
            className="bg-white p-6 rounded-2xl border border-champagne/20 shadow-sm flex items-center justify-between">
            
              <div>
                <p className="text-sm text-muted mb-1">{stat.label}</p>
                <p className="text-3xl font-serif text-charcoal">
                  {stat.value}
                </p>
              </div>
              <div
              className={`w-12 h-12 rounded-full bg-cream-light flex items-center justify-center ${stat.color}`}>
              
                <stat.icon size={24} />
              </div>
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Charts Section */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.4
            }}
            className="lg:col-span-2 bg-white p-6 rounded-2xl border border-champagne/20 shadow-sm">
            
            <h2 className="text-xl font-serif text-charcoal mb-6">
              Meal Breakdown
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={mealData}
                  margin={{
                    top: 5,
                    right: 20,
                    bottom: 25,
                    left: 0
                  }}>
                  
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#EADDD7" />
                  
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: 12,
                      fill: '#6B6B6B'
                    }}
                    dy={10} />
                  
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fontSize: 12,
                      fill: '#6B6B6B'
                    }} />
                  
                  <RechartsTooltip
                    cursor={{
                      fill: '#FAF6F0'
                    }}
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #EADDD7',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }} />
                  
                  <Bar
                    dataKey="count"
                    fill="#C9A96E"
                    radius={[4, 4, 0, 0]}
                    barSize={40} />
                  
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.5
            }}
            className="bg-white p-6 rounded-2xl border border-champagne/20 shadow-sm flex flex-col">
            
            <h2 className="text-xl font-serif text-charcoal mb-2">
              Attendance Rate
            </h2>
            <div className="flex-grow flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={attendanceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value">
                    
                    {attendanceData.map((entry, index) =>
                    <Cell key={`cell-${index}`} fill={entry.color} />
                    )}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                <span className="text-2xl font-serif text-charcoal">
                  {Math.round(totalConfirmed / totalInvited * 100)}%
                </span>
                <span className="text-xs text-muted">Confirmed</span>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-4 text-xs">
              {attendanceData.map((item) =>
              <div key={item.name} className="flex items-center gap-1">
                  <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor: item.color
                  }} />
                
                  <span className="text-muted">{item.name}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Guest List Table */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.6
          }}
          className="bg-white rounded-2xl border border-champagne/20 shadow-sm overflow-hidden">
          
          <div className="p-6 border-b border-champagne/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-xl font-serif text-charcoal">Guest List</h2>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  size={16} />
                
                <input
                  type="text"
                  placeholder="Search guests..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 border border-champagne/30 rounded-lg text-sm focus:outline-none focus:border-champagne w-full sm:w-64" />
                
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-champagne/30 rounded-lg text-sm focus:outline-none focus:border-champagne bg-white">
                
                <option value="all">All Statuses</option>
                <option value="confirmed">Confirmed</option>
                <option value="pending">Pending</option>
                <option value="declined">Declined</option>
              </select>
              <button className="px-4 py-2 bg-champagne hover:bg-champagne-dark text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium whitespace-nowrap">
                <Plus size={16} /> Add Guest
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-cream-light text-muted text-xs uppercase tracking-wider border-b border-champagne/10">
                  <th className="p-4 font-medium">Name & Code</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Party Size</th>
                  <th className="p-4 font-medium">Meal Choice</th>
                  <th className="p-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-champagne/10">
                {filteredGuests.map((guest) =>
                <tr
                  key={guest.id}
                  className="hover:bg-champagne/5 transition-colors">
                  
                    <td className="p-4">
                      <div className="font-medium text-charcoal">
                        {guest.name}
                      </div>
                      <div className="text-xs text-muted font-mono mt-0.5">
                        {guest.code}
                      </div>
                    </td>
                    <td className="p-4">{getStatusBadge(guest.status)}</td>
                    <td className="p-4">
                      <div className="text-sm text-charcoal">
                        {guest.status === 'confirmed' ?
                      1 + guest.plusOnes.length :
                      `1 + ${guest.allowedPlusOnes} allowed`}
                      </div>
                      {guest.plusOnes.length > 0 &&
                    <div className="text-xs text-muted mt-0.5">
                          w/{' '}
                          {guest.plusOnes.
                      map((p) => p.name || 'Guest').
                      join(', ')}
                        </div>
                    }
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-charcoal">
                        {guest.mealChoice || '-'}
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <button className="text-champagne-dark hover:text-champagne text-sm font-medium underline underline-offset-2">
                        Edit
                      </button>
                    </td>
                  </tr>
                )}
                {filteredGuests.length === 0 &&
                <tr>
                    <td colSpan={5} className="p-8 text-center text-muted">
                      No guests found matching your criteria.
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>);

}