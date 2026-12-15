import React, { useEffect, useMemo, useState } from 'react';
import {
  Plane,
  Plus,
  Trash2,
  Wallet,
  CheckSquare,
  Square,
  Calendar,
  MapPin,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import type {
  BudgetCategory,
  PackingCategory,
  PackingTemplateKey,
  TripPlan,
  TripStatus,
} from './types';
import {
  calculateTripDays,
  createPresetPackingItems,
  loadTravelPlans,
  saveTravelPlans,
} from './travelStorage';

const BUDGET_CATEGORIES: BudgetCategory[] = [
  'Pengangkutan & Penerbangan',
  'Penginapan',
  'Makan & Minum',
  'Tiket & Aktiviti',
  'Membeli-belah & Lain-lain',
];

const PACKING_CATEGORIES: PackingCategory[] = [
  'Dokumen & Kewangan',
  'Pakaian',
  'Elektronik & Gajet',
  'Kesihatan & Toiletries',
  'Keperluan Keluarga',
];

const TRIP_STATUSES: TripStatus[] = ['Rancangan', 'Disahkan', 'Selesai'];

interface TravelPlannerPanelProps {
  onToast?: (message: string) => void;
}

export const TravelPlannerPanel: React.FC<TravelPlannerPanelProps> = ({ onToast }) => {
  const [plans, setPlans] = useState<TripPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'budget' | 'packing'>('budget');
  const [showNewTripForm, setShowNewTripForm] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDestination, setNewDestination] = useState('');
  const [newStartDate, setNewStartDate] = useState('2027-03-13');
  const [newEndDate, setNewEndDate] = useState('2027-03-16');
  const [newBudgetLimit, setNewBudgetLimit] = useState('1500');
  const [newNotes, setNewNotes] = useState('');

  const [budgetCategory, setBudgetCategory] = useState<BudgetCategory>('Penginapan');
  const [budgetTitle, setBudgetTitle] = useState('');
  const [budgetEstimated, setBudgetEstimated] = useState('');
  const [budgetActual, setBudgetActual] = useState('');

  const [packingCategory, setPackingCategory] = useState<PackingCategory>('Pakaian');
  const [packingLabel, setPackingLabel] = useState('');
  const [packingQty, setPackingQty] = useState('1');

  useEffect(() => {
    let active = true;
    loadTravelPlans().then((loaded) => {
      if (!active) return;
      setPlans(loaded);
      if (loaded.length > 0) {
        setSelectedTripId(loaded[0].id);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const persistPlans = async (updated: TripPlan[]) => {
    setPlans(updated);
    await saveTravelPlans(updated);
  };

  const activeTrip = useMemo(
    () => plans.find((p) => p.id === selectedTripId) ?? plans[0] ?? null,
    [plans, selectedTripId]
  );

  const budgetSummary = useMemo(() => {
    if (!activeTrip) {
      return { estimated: 0, actual: 0, remaining: 0, overLimit: false };
    }
    const estimated = activeTrip.budgetItems.reduce((sum, item) => sum + item.estimatedRM, 0);
    const actual = activeTrip.budgetItems.reduce((sum, item) => sum + item.actualRM, 0);
    const referenceTotal = actual > 0 ? actual : estimated;
    const remaining = activeTrip.totalBudgetLimitRM - referenceTotal;
    return {
      estimated,
      actual,
      remaining,
      overLimit: activeTrip.totalBudgetLimitRM > 0 && remaining < 0,
    };
  }, [activeTrip]);

  const packingSummary = useMemo(() => {
    if (!activeTrip || activeTrip.packingItems.length === 0) {
      return { total: 0, packed: 0, percent: 0 };
    }
    const total = activeTrip.packingItems.length;
    const packed = activeTrip.packingItems.filter((i) => i.packed).length;
    return {
      total,
      packed,
      percent: Math.round((packed / total) * 100),
    };
  }, [activeTrip]);

  const handleCreateTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDestination.trim()) return;

    const safeEnd = newEndDate >= newStartDate ? newEndDate : newStartDate;
    const created: TripPlan = {
      id: 'trip-' + Date.now(),
      title: newTitle.trim(),
      destination: newDestination.trim(),
      startDate: newStartDate,
      endDate: safeEnd,
      status: 'Rancangan',
      totalBudgetLimitRM: Math.max(0, Number(newBudgetLimit) || 0),
      notes: newNotes.trim(),
      budgetItems: [],
      packingItems: createPresetPackingItems('DOMESTIC'),
      updatedAt: new Date().toISOString(),
    };

    const updated = [created, ...plans];
    await persistPlans(updated);
    setSelectedTripId(created.id);
    setShowNewTripForm(false);
    setNewTitle('');
    setNewDestination('');
    setNewNotes('');
    onToast?.('Percutian baharu ditambah bersama senarai semak asas.');
  };

  const handleDeleteTrip = async (tripId: string) => {
    const updated = plans.filter((p) => p.id !== tripId);
    await persistPlans(updated);
    if (selectedTripId === tripId) {
      setSelectedTripId(updated[0]?.id ?? null);
    }
    onToast?.('Pelan percutian dipadam.');
  };

  const handleChangeTripStatus = async (status: TripStatus) => {
    if (!activeTrip) return;
    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? { ...p, status, updatedAt: new Date().toISOString() }
        : p
    );
    await persistPlans(updated);
  };

  const handleAddBudgetItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTrip || !budgetTitle.trim()) return;

    const newItem = {
      id: 'bud-' + Date.now(),
      category: budgetCategory,
      title: budgetTitle.trim(),
      estimatedRM: Math.max(0, Number(budgetEstimated) || 0),
      actualRM: Math.max(0, Number(budgetActual) || 0),
    };

    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            budgetItems: [...p.budgetItems, newItem],
            updatedAt: new Date().toISOString(),
          }
        : p
    );

    await persistPlans(updated);
    setBudgetTitle('');
    setBudgetEstimated('');
    setBudgetActual('');
    onToast?.('Item bajet ditambah.');
  };

  const handleDeleteBudgetItem = async (itemId: string) => {
    if (!activeTrip) return;
    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            budgetItems: p.budgetItems.filter((item) => item.id !== itemId),
            updatedAt: new Date().toISOString(),
          }
        : p
    );
    await persistPlans(updated);
  };

  const handleAddPackingItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTrip || !packingLabel.trim()) return;

    const newItem = {
      id: 'pack-' + Date.now(),
      category: packingCategory,
      label: packingLabel.trim(),
      qty: Math.max(1, Number(packingQty) || 1),
      packed: false,
    };

    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            packingItems: [...p.packingItems, newItem],
            updatedAt: new Date().toISOString(),
          }
        : p
    );

    await persistPlans(updated);
    setPackingLabel('');
    setPackingQty('1');
  };

  const handleTogglePackingItem = async (itemId: string) => {
    if (!activeTrip) return;
    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            packingItems: p.packingItems.map((item) =>
              item.id === itemId ? { ...item, packed: !item.packed } : item
            ),
            updatedAt: new Date().toISOString(),
          }
        : p
    );
    await persistPlans(updated);
  };

  const handleDeletePackingItem = async (itemId: string) => {
    if (!activeTrip) return;
    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            packingItems: p.packingItems.filter((item) => item.id !== itemId),
            updatedAt: new Date().toISOString(),
          }
        : p
    );
    await persistPlans(updated);
  };

  const handleApplyPackingPreset = async (template: PackingTemplateKey) => {
    if (!activeTrip) return;
    const presetItems = createPresetPackingItems(template);
    const existingLabels = new Set(
      activeTrip.packingItems.map((item) => item.label.toLowerCase())
    );
    const filteredNew = presetItems.filter(
      (item) => !existingLabels.has(item.label.toLowerCase())
    );

    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            packingItems: [...p.packingItems, ...filteredNew],
            updatedAt: new Date().toISOString(),
          }
        : p
    );
    await persistPlans(updated);
    onToast?.(filteredNew.length + ' item template ditambah ke senarai semak.');
  };

  const handleResetPackingChecks = async () => {
    if (!activeTrip) return;
    const updated = plans.map((p) =>
      p.id === activeTrip.id
        ? {
            ...p,
            packingItems: p.packingItems.map((item) => ({ ...item, packed: false })),
            updatedAt: new Date().toISOString(),
          }
        : p
    );
    await persistPlans(updated);
    onToast?.('Semua tanda senarai semak diset semula.');
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-xs text-slate-500">
        Memuatkan modul perancangan percutian...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#007AFF]">
            <Plane className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold">Perancangan Percutian, Bajet &amp; Senarai Semak</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Urus destinasi cuti sekolah, bajet dalam RM, dan senarai barang perjalanan.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowNewTripForm((prev) => !prev)}
          className="px-3.5 py-2 rounded-xl bg-[#007AFF] hover:bg-blue-600 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{showNewTripForm ? 'Tutup Borang' : 'Percutian Baharu'}</span>
        </button>
      </div>

      {showNewTripForm && (
        <form
          onSubmit={handleCreateTrip}
          className="bg-white dark:bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-blue-200 dark:border-blue-900 space-y-4 shadow-sm"
        >
          <h3 className="text-sm font-bold text-[#007AFF]">Cipta Pelan Percutian Baharu</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">Nama Percutian *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Cuti Penggal 1 Langkawi"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Destinasi *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Langkawi, Kedah"
                value={newDestination}
                onChange={(e) => setNewDestination(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Tarikh Mula</label>
              <input
                type="date"
                required
                value={newStartDate}
                onChange={(e) => setNewStartDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Tarikh Tamat</label>
              <input
                type="date"
                required
                value={newEndDate}
                onChange={(e) => setNewEndDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Had Bajet Keseluruhan (RM)</label>
              <input
                type="number"
                min="0"
                step="50"
                value={newBudgetLimit}
                onChange={(e) => setNewBudgetLimit(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Catatan Ringkas</label>
              <input
                type="text"
                placeholder="Contoh: Tempah feri Kuala Perlis awal"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewTripForm(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#007AFF] hover:bg-blue-600 text-white text-xs font-bold cursor-pointer"
            >
              Simpan Pelan Percutian
            </button>
          </div>
        </form>
      )}

      {plans.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-3">
          <Plane className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-sm font-bold">Belum Ada Pelan Percutian</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Klik butang <strong>Percutian Baharu</strong> di atas untuk merancang destinasi, mengira bajet dalam RM, dan menjana senarai semak perjalanan automatik.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {plans.map((trip) => {
              const isSelected = activeTrip?.id === trip.id;
              const days = calculateTripDays(trip.startDate, trip.endDate);
              return (
                <div
                  key={trip.id}
                  onClick={() => setSelectedTripId(trip.id)}
                  className={
                    'p-4 rounded-2xl border transition cursor-pointer space-y-2 ' +
                    (isSelected
                      ? 'bg-blue-50/70 dark:bg-blue-950/30 border-[#007AFF] shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300')
                  }
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 mb-1">
                        {trip.status} • {days} Hari
                      </span>
                      <h3 className="text-sm font-bold">{trip.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteTrip(trip.id);
                      }}
                      aria-label="Padam percutian"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#007AFF] shrink-0" />
                      <span>{trip.destination}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                      <span>
                        {trip.startDate} → {trip.endDate}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {activeTrip && (
            <div className="bg-white dark:bg-slate-900 p-3.5 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold">{activeTrip.title}</h3>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  {activeTrip.notes && (
                    <p className="text-xs text-slate-500 mt-0.5">{activeTrip.notes}</p>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {TRIP_STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleChangeTripStatus(st)}
                      className={
                        'px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer ' +
                        (activeTrip.status === st
                          ? 'bg-[#007AFF] text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300')
                      }
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveSubTab('budget')}
                  className={
                    'flex-1 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition cursor-pointer ' +
                    (activeSubTab === 'budget'
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700')
                  }
                >
                  <Wallet className="w-4 h-4" />
                  <span>Bajet Percutian (RM)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSubTab('packing')}
                  className={
                    'flex-1 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition cursor-pointer ' +
                    (activeSubTab === 'packing'
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700')
                  }
                >
                  <CheckSquare className="w-4 h-4" />
                  <span>
                    Senarai Semak ({packingSummary.packed}/{packingSummary.total})
                  </span>
                </button>
              </div>

              {activeSubTab === 'budget' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <span className="text-slate-500 block">Had Bajet</span>
                      <strong className="text-sm font-bold">
                        RM {activeTrip.totalBudgetLimitRM.toFixed(2)}
                      </strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <span className="text-slate-500 block">Anggaran Item</span>
                      <strong className="text-sm font-bold text-[#007AFF]">
                        RM {budgetSummary.estimated.toFixed(2)}
                      </strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <span className="text-slate-500 block">Belanja Sebenar</span>
                      <strong className="text-sm font-bold text-purple-600">
                        RM {budgetSummary.actual.toFixed(2)}
                      </strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <span className="text-slate-500 block">Baki Bajet</span>
                      <strong
                        className={
                          'text-sm font-bold ' +
                          (budgetSummary.overLimit ? 'text-rose-600' : 'text-emerald-600')
                        }
                      >
                        RM {budgetSummary.remaining.toFixed(2)}
                      </strong>
                    </div>
                  </div>

                  {budgetSummary.overLimit && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-200 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        Perbelanjaan melebihi had bajet asal sebanyak RM{' '}
                        {Math.abs(budgetSummary.remaining).toFixed(2)}.
                      </span>
                    </div>
                  )}

                  <form
                    onSubmit={handleAddBudgetItem}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl"
                  >
                    <select
                      aria-label="Kategori Bajet"
                      value={budgetCategory}
                      onChange={(e) => setBudgetCategory(e.target.value as BudgetCategory)}
                      className="sm:col-span-3 px-2.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700"
                    >
                      {BUDGET_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      placeholder="Perkara (cth: Hotel 3 Malam)"
                      value={budgetTitle}
                      onChange={(e) => setBudgetTitle(e.target.value)}
                      className="sm:col-span-4 px-2.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700"
                    />
                    <input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="Anggaran (RM)"
                      value={budgetEstimated}
                      onChange={(e) => setBudgetEstimated(e.target.value)}
                      className="sm:col-span-2 px-2.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700"
                    />
                    <input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="Sebenar (RM)"
                      value={budgetActual}
                      onChange={(e) => setBudgetActual(e.target.value)}
                      className="sm:col-span-2 px-2.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-1 py-2 px-3 rounded-lg bg-[#007AFF] hover:bg-blue-600 text-white font-bold flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>

                  {activeTrip.budgetItems.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-4">
                      Belum ada pecahan kos. Masukkan penginapan, tiket, atau bajet makan di atas.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {activeTrip.budgetItems.map((item) => (
                        <div
                          key={item.id}
                          className="py-2.5 flex items-center justify-between gap-2"
                        >
                          <div>
                            <span className="font-bold">{item.title}</span>
                            <span className="block text-[11px] text-slate-400">
                              {item.category}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <span className="block text-slate-500">
                                Anggaran: RM {item.estimatedRM.toFixed(2)}
                              </span>
                              <span className="font-bold text-purple-600">
                                Sebenar: RM {item.actualRM.toFixed(2)}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteBudgetItem(item.id)}
                              aria-label="Padam item bajet"
                              className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeSubTab === 'packing' && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold">
                        Kemajuan Persiapan: {packingSummary.packed} / {packingSummary.total} item
                      </span>
                      <span className="font-bold text-[#007AFF]">{packingSummary.percent}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#007AFF] to-emerald-500 transition-all"
                        style={{ width: packingSummary.percent + '%' }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-slate-500 inline-flex items-center gap-1 font-semibold">
                          <Sparkles className="w-3 h-3 text-amber-500" />
                          Template Pantas:
                        </span>
                        <button
                          type="button"
                          onClick={() => handleApplyPackingPreset('DOMESTIC')}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#007AFF] font-semibold cursor-pointer"
                        >
                          + Jalan Darat
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyPackingPreset('FLIGHT')}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#007AFF] font-semibold cursor-pointer"
                        >
                          + Penerbangan
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyPackingPreset('FAMILY')}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#007AFF] font-semibold cursor-pointer"
                        >
                          + Keluarga &amp; Anak
                        </button>
                      </div>

                      {packingSummary.packed > 0 && (
                        <button
                          type="button"
                          onClick={handleResetPackingChecks}
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-semibold cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Set Semula</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <form
                    onSubmit={handleAddPackingItem}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs"
                  >
                    <select
                      aria-label="Kategori Barang"
                      value={packingCategory}
                      onChange={(e) => setPackingCategory(e.target.value as PackingCategory)}
                      className="sm:col-span-4 px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
                    >
                      {PACKING_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      placeholder="Nama barang (cth: Tuala Mandi)"
                      value={packingLabel}
                      onChange={(e) => setPackingLabel(e.target.value)}
                      className="sm:col-span-5 px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
                    />
                    <input
                      type="number"
                      min="1"
                      max="99"
                      value={packingQty}
                      onChange={(e) => setPackingQty(e.target.value)}
                      className="sm:col-span-2 px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-1 py-2 px-3 rounded-lg bg-[#007AFF] hover:bg-blue-600 text-white font-bold flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>

                  <div className="space-y-3">
                    {PACKING_CATEGORIES.map((category) => {
                      const itemsInCat = activeTrip.packingItems.filter(
                        (item) => item.category === category
                      );
                      if (itemsInCat.length === 0) return null;

                      return (
                        <div key={category} className="space-y-1.5">
                          <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            {category}
                          </h4>
                          <div className="divide-y divide-slate-100 dark:divide-slate-800 rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                            {itemsInCat.map((item) => (
                              <div
                                key={item.id}
                                onClick={() => handleTogglePackingItem(item.id)}
                                className="px-3 py-2.5 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-center justify-between gap-2 text-xs cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5">
                                  {item.packed ? (
                                    <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                                  ) : (
                                    <Square className="w-4 h-4 text-slate-400 shrink-0" />
                                  )}
                                  <span
                                    className={
                                      item.packed
                                        ? 'line-through text-slate-400'
                                        : 'font-medium'
                                    }
                                  >
                                    {item.label}
                                  </span>
                                  {item.qty > 1 && (
                                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold">
                                      x{item.qty}
                                    </span>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeletePackingItem(item.id);
                                  }}
                                  aria-label="Padam item senarai semak"
                                  className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};
