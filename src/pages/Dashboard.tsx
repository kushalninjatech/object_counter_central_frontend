import { useQuery } from '@tanstack/react-query';
import { adminApi, healthApi } from '../services/api';
import {
  Building2,
  ScanLine,
  CheckCircle,
  XCircle,
  Clock,
  Server,
  Activity,
  AlertCircle,
  Camera
} from 'lucide-react';

export default function Dashboard() {
  const { data: health } = useQuery({
    queryKey: ['health'],
    queryFn: () => healthApi.check().then((res) => res.data),
    refetchInterval: 5000,
  });

  const { data: stats, isLoading } = useQuery({
    queryKey: ['system-stats'],
    queryFn: () => adminApi.getSystemStats().then((res) => res.data),
    refetchInterval: 10000,
  });

  const formatUptime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  // Stats cards
  const statCards = [
    {
      name: 'Total Organizations',
      value: stats?.total_organizations || 0,
      active: stats?.active_organizations || 0,
      icon: Building2,
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      name: 'Total Detections',
      value: stats?.total_detections || 0,
      icon: ScanLine,
      gradient: 'from-violet-500 to-violet-600',
    },
    {
      name: 'Success Rate',
      value: stats ? `${((stats.success_detections / (stats.total_detections || 1)) * 100).toFixed(1)}%` : '0%',
      icon: CheckCircle,
      gradient: 'from-emerald-500 to-emerald-600',
    },
    {
      name: 'Total Cameras',
      value: stats?.total_cameras || 0,
      icon: Camera,
      gradient: 'from-amber-500 to-amber-600',
    },
  ];

  // Detection status breakdown
  const detectionStats = [
    {
      name: 'Pending',
      value: stats?.pending_detections || 0,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      name: 'Processing',
      value: stats?.processing_detections || 0,
      icon: Activity,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      name: 'Success',
      value: stats?.success_detections || 0,
      icon: CheckCircle,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
    {
      name: 'Failed',
      value: stats?.failed_detections || 0,
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Central ANPR Server - System-Wide Overview</p>
      </div>

      {/* System Health Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-50 p-3 rounded-xl">
              <Server className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-sm font-medium text-gray-500">System Health</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                  health?.status === 'healthy'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {health?.status === 'healthy' ? 'Online' : 'Offline'}
                </span>
                <span className="text-xs text-gray-500">v{health?.version}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Uptime</div>
            <div className="text-lg font-semibold text-gray-900">
              {health?.uptime_seconds ? formatUptime(health.uptime_seconds) : '--'}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">CPU</div>
            <div className="text-lg font-semibold text-gray-900">
              {health?.cpu_usage?.toFixed(1)}%
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">RAM</div>
            <div className="text-lg font-semibold text-gray-900">
              {health?.ram_usage?.toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat) => (
              <div
                key={stat.name}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500 mb-2">{stat.name}</p>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                      {'active' in stat && (
                        <span className="text-sm text-gray-500">
                          ({stat.active} active)
                        </span>
                      )}
                    </div>
                  </div>
                  <div className={`bg-gradient-to-br ${stat.gradient} p-3 rounded-xl shadow-lg`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Detection Status Breakdown */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-50 p-2 rounded-xl">
                <ScanLine className="h-5 w-5 text-indigo-600" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Detection Status Breakdown</h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {detectionStats.map((stat) => (
                <div
                  key={stat.name}
                  className={`${stat.bgColor} rounded-xl p-4 border border-gray-100`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-white`}>
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{stat.value.toLocaleString()}</p>
                      <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            {stats && stats.total_detections > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Processing Overview</span>
                  <span className="text-sm text-gray-500">
                    {stats.total_detections.toLocaleString()} total
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div className="h-full flex">
                    <div
                      className="bg-emerald-500"
                      style={{ width: `${(stats.success_detections / stats.total_detections) * 100}%` }}
                      title={`Success: ${stats.success_detections}`}
                    />
                    <div
                      className="bg-yellow-500"
                      style={{ width: `${(stats.pending_detections / stats.total_detections) * 100}%` }}
                      title={`Pending: ${stats.pending_detections}`}
                    />
                    <div
                      className="bg-blue-500"
                      style={{ width: `${(stats.processing_detections / stats.total_detections) * 100}%` }}
                      title={`Processing: ${stats.processing_detections}`}
                    />
                    <div
                      className="bg-red-500"
                      style={{ width: `${(stats.failed_detections / stats.total_detections) * 100}%` }}
                      title={`Failed: ${stats.failed_detections}`}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* System Info */}
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="h-6 w-6" />
              <h2 className="text-lg font-semibold">Super Admin - System Information</h2>
            </div>
            <div className="space-y-2 text-sm opacity-90">
              <p><strong>You are viewing system-wide statistics across all organizations.</strong></p>
              <p>• Central ANPR Server managing all client organizations</p>
              <p>• Receives vehicle detection uploads from client systems</p>
              <p>• Processes numberplate recognition using AI/LLM</p>
              <p>• Provides API access for clients to query detection results</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
