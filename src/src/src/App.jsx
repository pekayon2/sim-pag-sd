```jsx
import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  FileText,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  School,
  CalendarCheck,
  TrendingUp
} from 'lucide-react';

const menus = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'guru', label: 'Data Guru', icon: Users },
  { id: 'siswa', label: 'Data Siswa', icon: GraduationCap },
  { id: 'pembelajaran', label: 'CP, TP & ATP', icon: BookOpen },
  { id: 'presensi', label: 'Presensi', icon: CalendarCheck },
  { id: 'asesmen', label: 'Asesmen', icon: ClipboardCheck },
  { id: 'laporan', label: 'Laporan', icon: FileText },
  { id: 'pengaturan', label: 'Pengaturan', icon: Settings }
];

function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeItem = menus.find(item => item.id === activeMenu);

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 bg-emerald-900 text-white
        flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-5 border-b border-emerald-700">
          <div className="flex items-center gap-3">
            <div className="bg-white text-emerald-800 rounded-xl p-2">
              <School size={27} />
            </div>
            <div>
              <h1 className="font-bold text-lg">SIM-PAG SD</h1>
              <p className="text-xs text-emerald-200">
                Sistem Manajemen Sekolah
              </p>
            </div>
          </div>
        </div>

        <div className="px-5 py-5">
          <p className="text-xs text-emerald-300 uppercase tracking-wider">
            Menu Utama
          </p>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          {menus.map(item => {
            const Icon = item.icon;
            const selected = activeMenu === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveMenu(item.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3
                  rounded-xl text-sm text-left transition
                  ${selected
                    ? 'bg-white text-emerald-900 font-semibold'
                    : 'text-emerald-100 hover:bg-emerald-800'}
                `}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-emerald-700">
          <div className="text-sm font-semibold">SDN Pekayon II</div>
          <div className="text-xs text-emerald-300 mt-1">
            Sukadiri, Kabupaten Tangerang
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0">

        <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Buka menu"
            >
              {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {activeItem?.label}
              </h2>
              <p className="text-xs text-slate-500">
                Sistem Informasi Manajemen Pembelajaran
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="relative p-2 rounded-lg hover:bg-slate-100"
              aria-label="Notifikasi"
            >
              <Bell size={20} className="text-slate-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-slate-800">
                Administrator
              </p>
              <p className="text-xs text-slate-500">Admin Sekolah</p>
            </div>

            <div className="w-9 h-9 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-bold">
              A
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto">

          {activeMenu === 'dashboard' ? (
            <>
              <div className="mb-7">
                <h1 className="text-2xl font-bold text-slate-800">
                  Selamat Datang di SIM-PAG SD
                </h1>
                <p className="text-slate-500 mt-2">
                  Sistem Informasi Manajemen Pembelajaran dan Administrasi Guru.
                </p>
              </div>

              <div className="bg-emerald-800 text-white rounded-2xl p-6 md:p-8 mb-7">
                <div className="flex items-center gap-3 mb-3">
                  <School size={30} />
                  <span className="text-emerald-200 text-sm">
                    Sekolah Implementasi
                  </span>
                </div>
                <h2 className="text-2xl font-bold">
                  SDN Pekayon II
                </h2>
                <p className="text-emerald-100 mt-2">
                  Sukadiri, Kabupaten Tangerang, Banten
                </p>
                <p className="text-sm text-emerald-200 mt-5">
                  Sistem Manajemen Pembelajaran dan Administrasi Guru Sekolah Dasar
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">

                {[
                  {
                    label: 'Data Guru',
                    value: '—',
                    icon: Users,
                    color: 'blue'
                  },
                  {
                    label: 'Data Siswa',
                    value: '—',
                    icon: GraduationCap,
                    color: 'violet'
                  },
                  {
                    label: 'Presensi Hari Ini',
                    value: '—',
                    icon: CalendarCheck,
                    color: 'emerald'
                  },
                  {
                    label: 'Asesmen',
                    value: '—',
                    icon: ClipboardCheck,
                    color: 'amber'
                  }
                ].map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={index}
                      className="bg-white rounded-xl border border-slate-200 p-5"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                          {stat.label}
                        </p>
                        <Icon size={22} className="text-emerald-700" />
                      </div>
                      <p className="text-3xl font-bold text-slate-800 mt-4">
                        {stat.value}
                      </p>
                      <p className="text-xs text-slate-400 mt-2">
                        Menunggu integrasi database
                      </p>
                    </div>
                  );
                })}

              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                <section className="bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <BookOpen className="text-emerald-700" />
                    <h3 className="font-bold text-slate-800">
                      Modul Pembelajaran
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {[
                      'Capaian Pembelajaran (CP)',
                      'Tujuan Pembelajaran (TP)',
                      'Alur Tujuan Pembelajaran (ATP)'
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                      >
                        <TrendingUp size={18} className="text-emerald-700" />
                        <span className="text-sm text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-5">
                    <ClipboardCheck className="text-emerald-700" />
                    <h3 className="font-bold text-slate-800">
                      Administrasi Sekolah
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {[
                      'Presensi siswa',
                      'Asesmen pembelajaran',
                      'Laporan hasil belajar'
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                      >
                        <FileText size={18} className="text-emerald-700" />
                        <span className="text-sm text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </section>

              </div>
            </>
          ) : (
            <section className="bg-white border border-slate-200 rounded-xl p-8 text-center">
              <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                {activeItem && <activeItem.icon size={27} />}
              </div>
              <h2 className="text-xl font-bold text-slate-800">
                {activeItem?.label}
              </h2>
              <p className="text-slate-500 mt-3 max-w-lg mx-auto">
                Modul ini sudah disiapkan pada navigasi aplikasi dan akan
                dikembangkan serta dihubungkan dengan database pada tahap
                berikutnya.
              </p>
              <p className="text-xs text-slate-400 mt-5">
                SIM-PAG SD — SDN Pekayon II
              </p>
            </section>
          )}

          <footer className="mt-10 py-5 border-t border-slate-200 text-center text-xs text-slate-400">
            © 2026 SIM-PAG SD — SDN Pekayon II.
            Sistem Informasi Manajemen Pembelajaran dan Administrasi Guru.
          </footer>

        </div>
      </main>
    </div>
  );
}

export default App;
```
