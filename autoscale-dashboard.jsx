import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight, TrendingUp, Zap, Eye, Layers, Activity, AlertCircle } from 'lucide-react';

export default function AutoScaleDashboard() {
  const [scrollY, setScrollY] = useState(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleResize = () => setWindowWidth(window.innerWidth);
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Comprehensive data for visualizations
  const cpuData = [
    { time: '00:00', usage: 45, target: 70 },
    { time: '04:00', usage: 38, target: 70 },
    { time: '08:00', usage: 62, target: 70 },
    { time: '12:00', usage: 85, target: 70 },
    { time: '16:00', usage: 72, target: 70 },
    { time: '20:00', usage: 58, target: 70 },
    { time: '24:00', usage: 48, target: 70 }
  ];

  const scalingData = [
    { timestamp: '0h', instances: 2, requests: 1200 },
    { timestamp: '2h', instances: 3, requests: 2100 },
    { timestamp: '4h', instances: 5, requests: 4200 },
    { timestamp: '6h', instances: 8, requests: 6800 },
    { timestamp: '8h', instances: 12, requests: 9200 },
    { timestamp: '10h', instances: 10, requests: 7800 },
    { timestamp: '12h', instances: 6, requests: 5100 }
  ];

  const responseTimeData = [
    { second: '0', latency: 45 },
    { second: '10', latency: 52 },
    { second: '20', latency: 48 },
    { second: '30', latency: 61 },
    { second: '40', latency: 58 },
    { second: '50', latency: 64 }
  ];

  const memoryData = [
    { service: 'API', usage: 65 },
    { service: 'Cache', usage: 45 },
    { service: 'Queue', usage: 28 },
    { service: 'Database', usage: 72 },
    { service: 'Storage', usage: 55 }
  ];

  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffa502', '#6c5ce7'];

  const StatCard = ({ icon: Icon, label, value, change, isPositive }) => (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-950 border border-slate-700/50 p-6 hover:border-slate-600/80 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-slate-800/50 rounded-lg group-hover:bg-blue-500/20 transition-colors duration-300">
            <Icon className="w-5 h-5 text-blue-400" />
          </div>
          <div className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
            {change}%
          </div>
        </div>
        <h3 className="text-slate-400 text-sm font-medium mb-2">{label}</h3>
        <p className="text-3xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">{value}</p>
      </div>
    </div>
  );

  const MetricCard = ({ title, children }) => (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900/60 to-slate-950/60 border border-slate-700/50 p-6 backdrop-blur-sm hover:border-slate-600/80 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
        {title}
      </h3>
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-slate-950 to-purple-950/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-slate-700/20 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">AutoScale Control</h1>
                <p className="text-xs sm:text-sm text-slate-400">Real-time Infrastructure Monitoring</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl sm:text-3xl font-bold text-green-400">{windowWidth}px</p>
              <p className="text-xs sm:text-sm text-slate-400">Viewport Width</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Stats Grid */}
        <section className="mb-8 sm:mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <StatCard icon={Activity} label="Active Instances" value="12" change="24" isPositive={true} />
            <StatCard icon={TrendingUp} label="CPU Usage" value="72.5%" change="5" isPositive={false} />
            <StatCard icon={Eye} label="Requests/sec" value="4.2K" change="32" isPositive={true} />
            <StatCard icon={Layers} label="Memory Load" value="58.3%" change="8" isPositive={false} />
          </div>
        </section>

        {/* Main Metrics */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div className="lg:col-span-2">
            <MetricCard title="CPU Usage Over Time">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={cpuData}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="time" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="usage" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorUsage)"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="target" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fillOpacity={0}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </MetricCard>
          </div>

          <div>
            <MetricCard title="Memory by Service">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={memoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="usage"
                  >
                    {memoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {memoryData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors[idx] }}></div>
                      <span className="text-slate-300">{item.service}</span>
                    </div>
                    <span className="font-semibold text-white">{item.usage}%</span>
                  </div>
                ))}
              </div>
            </MetricCard>
          </div>
        </section>

        {/* Scaling Metrics */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <MetricCard title="Instance Scaling Timeline">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={scalingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="timestamp" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Line 
                  type="monotone" 
                  dataKey="instances" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ fill: '#10b981', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </MetricCard>

          <MetricCard title="Request Volume vs Instances">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={scalingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="timestamp" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="requests" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </MetricCard>
        </section>

        {/* Response Time */}
        <section className="mb-8 sm:mb-12">
          <MetricCard title="Response Time Latency">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={responseTimeData}>
                <defs>
                  <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="second" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" label={{ value: 'ms', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                  labelStyle={{ color: '#e2e8f0' }}
                  formatter={(value) => `${value}ms`}
                />
                <Line 
                  type="monotone" 
                  dataKey="latency" 
                  stroke="#ec4899" 
                  strokeWidth={3}
                  dot={{ fill: '#ec4899', r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </MetricCard>
        </section>

        {/* Alert Section */}
        <section className="mb-8 sm:mb-12">
          <div className="rounded-2xl bg-gradient-to-br from-amber-950/40 to-orange-950/40 border border-amber-700/50 p-6 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-amber-500/20 rounded-lg mt-1">
                <AlertCircle className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="font-bold text-white mb-2">Scaling Alert</h3>
                <p className="text-amber-200 text-sm mb-3">
                  System is approaching CPU threshold (72.5% / 75%). Consider implementing additional scaling rules for peak hours (12:00-18:00).
                </p>
                <button className="px-4 py-2 bg-amber-600 hover:bg-amber-700 rounded-lg text-white text-sm font-semibold transition-colors duration-200">
                  Review Scaling Policy
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Responsive Grid Showcase */}
        <section className="mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            Responsive Component Grid
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/30 p-6 aspect-square flex flex-col items-center justify-center hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 cursor-pointer"
                style={{
                  animation: `slideUp 0.6s ease-out ${i * 0.05}s both`
                }}
              >
                <style>{`
                  @keyframes slideUp {
                    from {
                      opacity: 0;
                      transform: translateY(20px);
                    }
                    to {
                      opacity: 1;
                      transform: translateY(0);
                    }
                  }
                `}</style>
                <div className="text-4xl font-bold bg-gradient-to-br from-blue-400 to-purple-400 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:to-purple-300 transition-all duration-300">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <p className="text-slate-400 text-xs mt-2 group-hover:text-slate-300 transition-colors duration-300">Component</p>
              </div>
            ))}
          </div>
        </section>

        {/* Scaling Info Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {[
            { title: 'Horizontal Scaling', desc: 'Automatic addition of instances based on load', icon: '↔️' },
            { title: 'Vertical Scaling', desc: 'Dynamic resource allocation per instance', icon: '↕️' },
            { title: 'Load Balancing', desc: 'Intelligent request distribution', icon: '⚖️' },
            { title: 'Auto-Recovery', desc: 'Self-healing for failed instances', icon: '🔄' },
            { title: 'Cost Optimization', desc: 'Efficient resource utilization', icon: '💰' },
            { title: 'Performance Tuning', desc: 'Real-time optimization algorithms', icon: '⚡' }
          ].map((item, idx) => (
            <div
              key={idx}
              className="group rounded-xl bg-gradient-to-br from-slate-800/30 to-slate-900/30 border border-slate-700/30 p-6 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
              <h3 className="font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">{item.title}</h3>
              <p className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">{item.desc}</p>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700/20 bg-gradient-to-b from-slate-950/50 to-slate-950 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">API Docs</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Community</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700/20 pt-8 flex flex-col sm:flex-row items-center justify-between">
            <p className="text-slate-400 text-sm mb-4 sm:mb-0">© 2024 AutoScale Control. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">Twitter</a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">GitHub</a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors text-sm">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
