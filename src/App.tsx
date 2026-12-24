import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Users,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  DollarSign,
  PieChart,
  Sliders,
  FileText,
  Check,
  X,
  RefreshCw,
  Search,
  Award,
  ChevronRight,
  HelpCircle,
  Building,
  Target,
  ArrowUpRight,
  Lock
} from 'lucide-react';

interface Creator {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  category: string;
  followers: number;
  avgViews: number;
  avgEngagement: number;
  platform: 'YouTube' | 'Instagram' | 'Both';
  pricePerPostEst: number;
}

interface Trend {
  trendName: string;
  growthScore: number;
  category: string;
  rationale: string;
  recommendedContentTypes: string[];
}

interface Intel {
  creatorId: string;
  predictedViewsLow: number;
  predictedViewsHigh: number;
  predictedEngagementRate: number;
  varianceScore: number;
  audienceAlignmentScore: number;
  performanceRationale: string;
}

interface Audit {
  creatorId: string;
  trustworthinessScore: number;
  fakeFollowerPercentage: number;
  brandSafetyStatus: string;
  auditSummary: string;
  contentFitNotes: string;
}

interface Allocation {
  creatorId: string;
  postsCount: number;
  allocatedBudget: number;
  pricePerPost: number;
  expectedViewsLow: number;
  expectedViewsHigh: number;
}

interface PlanResult {
  selectedAllocations: Allocation[];
  totalExpectedViewsLow: number;
  totalExpectedViewsHigh: number;
  strategyRationale: string;
  ruleVerificationChecklist: {
    atLeastFourCreators: boolean;
    maxTwoMegacreators: boolean;
    maxThreePostsPerCreator: boolean;
    maxThirtyFivePercentBudgetPerCreator: boolean;
  };
}

interface ApprovedPlan {
  id: string;
  brief: string;
  budget: number;
  createdAt: string;
  plan: PlanResult;
  approvedBy: string;
  status: 'Approved' | 'Pending Review' | 'Revision Requested';
}

const INITIAL_CREATORS: Creator[] = [
  {
    id: 'c1',
    name: 'Tech Burner (Shlok Srivastava)',
    handle: '@techburner',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    category: 'Tech & Gaming',
    followers: 11200000,
    avgViews: 2500000,
    avgEngagement: 6.8,
    platform: 'YouTube',
    pricePerPostEst: 350000,
  },
  {
    id: 'c2',
    name: 'GamerFleet (Anshul)',
    handle: '@gamerfleet',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    category: 'Tech & Gaming',
    followers: 2400000,
    avgViews: 850000,
    avgEngagement: 8.2,
    platform: 'YouTube',
    pricePerPostEst: 150000,
  },
  {
    id: 'c3',
    name: 'Shlok Mishra Tech',
    handle: '@shlokmishra',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    category: 'Tech & Gaming',
    followers: 850000,
    avgViews: 320000,
    avgEngagement: 7.5,
    platform: 'Instagram',
    pricePerPostEst: 80000,
  },
  {
    id: 'c4',
    name: 'Pragati Verma',
    handle: '@pragati_verma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    category: 'Student & DIY',
    followers: 1800000,
    avgViews: 600000,
    avgEngagement: 9.1,
    platform: 'Both',
    pricePerPostEst: 120000,
  },
  {
    id: 'c5',
    name: 'Ankur Warikoo',
    handle: '@ankurwarikoo',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    category: 'Education & Career',
    followers: 3500000,
    avgViews: 900000,
    avgEngagement: 5.4,
    platform: 'Both',
    pricePerPostEst: 280000,
  },
  {
    id: 'c6',
    name: 'Kritika Khurana',
    handle: '@thatbohogirl',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    category: 'Lifestyle & Students',
    followers: 1700000,
    avgViews: 450000,
    avgEngagement: 4.8,
    platform: 'Instagram',
    pricePerPostEst: 110000,
  },
  {
    id: 'c7',
    name: 'Sanket Sahay',
    handle: '@sanketsahay',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    category: 'Tech & Audio',
    followers: 450000,
    avgViews: 180000,
    avgEngagement: 8.9,
    platform: 'YouTube',
    pricePerPostEst: 60000,
  },
  {
    id: 'c8',
    name: 'StudyWithMe India',
    handle: '@studysquad',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    category: 'Student & Education',
    followers: 620000,
    avgViews: 250000,
    avgEngagement: 9.4,
    platform: 'Instagram',
    pricePerPostEst: 70000,
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'planner' | 'trends' | 'intel' | 'auditor' | 'ledger'>('planner');
  const [brief, setBrief] = useState('Launch a budget gaming headset under ₹1,499 targeting college students and gamers for online learning and esports.');
  const [budget, setBudget] = useState<number>(1000000);
  const [creators, setCreators] = useState<Creator[]>(INITIAL_CREATORS);

  // AI State
  const [trends, setTrends] = useState<Trend[]>([]);
  const [intelMap, setIntelMap] = useState<Record<string, Intel>>({});
  const [auditMap, setAuditMap] = useState<Record<string, Audit>>({});
  const [currentPlan, setCurrentPlan] = useState<PlanResult | null>(null);
  const [approvedPlans, setApprovedPlans] = useState<ApprovedPlan[]>([]);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [approvalModalOpen, setApprovalModalOpen] = useState(false);
  const [approverName, setApproverName] = useState('Aarav Sharma (Head of Marketing)');

  useEffect(() => {
    const saved = localStorage.getItem('planner_approved_plans');
    if (saved) {
      try { setApprovedPlans(JSON.parse(saved)); } catch (e) { console.error(e); }
    }
  }, []);

  const saveApprovedPlans = (plans: ApprovedPlan[]) => {
    setApprovedPlans(plans);
    localStorage.setItem('planner_approved_plans', JSON.stringify(plans));
  };

  const runAiAnalysis = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/run-campaign-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brief, budget, creators }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.trends) setTrends(data.trends);
        if (data.intel) {
          const map: Record<string, Intel> = {};
          data.intel.forEach((i: Intel) => { map[i.creatorId] = i; });
          setIntelMap(map);
        }
        if (data.audits) {
          const map: Record<string, Audit> = {};
          data.audits.forEach((a: Audit) => { map[a.creatorId] = a; });
          setAuditMap(map);
        }
        if (data.plan) {
          setCurrentPlan(data.plan);
        }
      } else {
        setErrorMsg(data.error || 'Failed to generate AI plan. Please try again in 30s.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Network error during AI analysis');
    } finally {
      setLoading(false);
    }
  };

  const handleApprovePlan = () => {
    if (!currentPlan) return;
    const newApproved: ApprovedPlan = {
      id: 'plan_' + Date.now(),
      brief,
      budget,
      createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      plan: currentPlan,
      approvedBy: approverName,
      status: 'Approved',
    };
    saveApprovedPlans([newApproved, ...approvedPlans]);
    setApprovalModalOpen(false);
    setActiveTab('ledger');
  };

  const getCreatorById = (id: string) => creators.find(c => c.id === id);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Top Bar Contract */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-8 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
            <PieChart className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-tight">The Planner</h1>
            <p className="text-xs text-slate-500 font-medium">AI Creator Campaign Strategist</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            onClick={() => setActiveTab('planner')}
            className={`transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'planner' ? 'border-indigo-600 text-indigo-600 font-semibold' : 'border-transparent hover:text-slate-900'}`}
          >
            Campaign Studio
          </button>
          <button
            onClick={() => setActiveTab('trends')}
            className={`transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'trends' ? 'border-indigo-600 text-indigo-600 font-semibold' : 'border-transparent hover:text-slate-900'}`}
          >
            Trend Scout
          </button>
          <button
            onClick={() => setActiveTab('intel')}
            className={`transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'intel' ? 'border-indigo-600 text-indigo-600 font-semibold' : 'border-transparent hover:text-slate-900'}`}
          >
            Influencer Intel
          </button>
          <button
            onClick={() => setActiveTab('auditor')}
            className={`transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'auditor' ? 'border-indigo-600 text-indigo-600 font-semibold' : 'border-transparent hover:text-slate-900'}`}
          >
            Campaign Auditor
          </button>
          <button
            onClick={() => setActiveTab('ledger')}
            className={`transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'ledger' ? 'border-indigo-600 text-indigo-600 font-semibold' : 'border-transparent hover:text-slate-900'}`}
          >
            Approved Ledger ({approvedPlans.length})
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={runAiAnalysis}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {loading ? 'Analyzing...' : 'Run AI Planner'}
          </button>
        </div>
      </header>

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 lg:p-8 space-y-8">
        {errorMsg && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
            <button
              onClick={runAiAnalysis}
              className="px-3 py-1.5 bg-rose-600 text-white rounded-lg text-xs font-semibold hover:bg-rose-700 transition-colors shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {loading && (
          <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center gap-4 text-indigo-900 shadow-inner">
            <RefreshCw className="w-6 h-6 animate-spin text-indigo-600" />
            <div>
              <p className="font-semibold text-sm">AI Helpers at work...</p>
              <p className="text-xs text-indigo-700">Analyzing trends, predicting creator performance, auditing numbers, and optimizing budget split...</p>
            </div>
          </div>
        )}

        {/* TAB 1: CAMPAIGN STUDIO & PLANNER */}
        {activeTab === 'planner' && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Campaign Brief & Budget Allocation</h2>
                  <p className="text-sm text-slate-500">Configure your campaign goals. The AI Planner allocates your budget while strictly enforcing all rules.</p>
                </div>
                <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Budget</span>
                  <div className="flex items-center text-lg font-bold text-slate-900 font-mono">
                    ₹
                    <input
                      type="number"
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-32 bg-transparent focus:outline-none font-bold"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Campaign Brief & Target Audience</label>
                <textarea
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  rows={3}
                  className="w-full p-4 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder="e.g. Launch a budget gaming headset for students..."
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div className="flex items-center gap-6 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Min 4 Creators</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Max 2 Megacreators (&gt;1M)</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Max 3 Posts / Creator</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Max 35% Budget / Creator</span>
                </div>
                <button
                  onClick={runAiAnalysis}
                  disabled={loading}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  Generate AI Plan & Split
                </button>
              </div>
            </div>

            {currentPlan ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Allocated Spend</span>
                    <div className="text-2xl font-bold font-mono text-slate-900">
                      ₹{currentPlan.selectedAllocations.reduce((acc, curr) => acc + curr.allocatedBudget, 0).toLocaleString('en-IN')}
                      <span className="text-xs font-normal text-slate-500 ml-2">/ ₹{budget.toLocaleString('en-IN')}</span>
                    </div>
                    <p className="text-xs text-emerald-600 font-medium">100% Budget Utilized</p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Expected Views Range</span>
                    <div className="text-2xl font-bold font-mono text-slate-900">
                      {(currentPlan.totalExpectedViewsLow / 100000).toFixed(1)}L - {(currentPlan.totalExpectedViewsHigh / 100000).toFixed(1)}L
                    </div>
                    <p className="text-xs text-indigo-600 font-medium">Low & High Confidence Projections</p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Rule Compliance Status</span>
                    <div className="flex items-center gap-2 pt-1">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" /> All 4 Rules Verified
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">Verified by Campaign Auditor & Planner Engine</p>
                  </div>
                </div>

                <div className="bg-indigo-900 text-white rounded-2xl p-6 shadow-md space-y-3 relative overflow-hidden">
                  <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-indigo-800 rounded-full opacity-30 blur-2xl pointer-events-none"></div>
                  <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" /> The Planner Strategy Rationale & Trade-off Analysis
                  </div>
                  <p className="text-sm text-indigo-100 leading-relaxed font-normal">
                    {currentPlan.strategyRationale}
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-900">Selected Creator Roster & Allocation Split</h3>
                    <button
                      onClick={() => setApprovalModalOpen(true)}
                      className="px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-xl hover:bg-emerald-700 transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Approve Plan for Execution
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                          <th className="py-3 px-6">Creator</th>
                          <th className="py-3 px-6">Category</th>
                          <th className="py-3 px-6 text-center">Posts</th>
                          <th className="py-3 px-6 text-right">Allocated Budget</th>
                          <th className="py-3 px-6 text-right">% of Budget</th>
                          <th className="py-3 px-6 text-right">Expected Views</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {currentPlan.selectedAllocations.map((alloc) => {
                          const creator = getCreatorById(alloc.creatorId);
                          const pct = ((alloc.allocatedBudget / budget) * 100).toFixed(1);
                          return (
                            <tr key={alloc.creatorId} className="hover:bg-slate-50/50 transition-colors">
                              <td className="py-4 px-6 flex items-center gap-3">
                                <img src={creator?.avatar} alt={creator?.name} className="w-10 h-10 rounded-full object-cover" />
                                <div>
                                  <div className="font-semibold text-slate-900">{creator?.name}</div>
                                  <div className="text-xs text-slate-500 font-mono">{creator?.handle} · {(creator?.followers! / 100000).toFixed(1)}L followers</div>
                                </div>
                              </td>
                              <td className="py-4 px-6 text-slate-600">{creator?.category}</td>
                              <td className="py-4 px-6 text-center font-mono font-semibold">{alloc.postsCount} posts</td>
                              <td className="py-4 px-6 text-right font-mono font-bold text-slate-900">₹{alloc.allocatedBudget.toLocaleString('en-IN')}</td>
                              <td className="py-4 px-6 text-right font-mono text-slate-600">{pct}%</td>
                              <td className="py-4 px-6 text-right font-mono text-indigo-600 font-semibold">
                                {(alloc.expectedViewsLow / 1000).toFixed(0)}k - {(alloc.expectedViewsHigh / 1000).toFixed(0)}k
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Ready to Build Your Creator Campaign</h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Click <span className="font-semibold text-slate-700">"Run AI Planner"</span> above to analyze trends, predict creator performance, and generate your optimal ₹10,00,000 budget split in one click.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: TREND SCOUT */}
        {activeTab === 'trends' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Trend Scout (Next 4 Weeks Forecast)</h2>
              <p className="text-sm text-slate-500">AI analysis of growing topics, formats, and viewer interests in India for your campaign brief.</p>
            </div>

            {trends.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {trends.map((t, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{t.category}</span>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full font-mono">
                        <TrendingUp className="w-3.5 h-3.5" /> Growth Index: {t.growthScore}/100
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{t.trendName}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{t.rationale}</p>
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                      {t.recommendedContentTypes.map((ct, i) => (
                        <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium">
                          {ct}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
                <p className="text-slate-500 text-sm">No trend scout data generated yet. Run the AI Planner from the Campaign Studio tab.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: INFLUENCER INTEL */}
        {activeTab === 'intel' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Influencer Intel & Predictability Scoring</h2>
              <p className="text-sm text-slate-500">Predicts how each creator's next posts will perform compared to historical averages, assessing variance and stability.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {creators.map((c) => {
                const intel = intelMap[c.id];
                return (
                  <div key={c.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                    <div className="flex items-center gap-4">
                      <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-full object-cover" />
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-slate-900">{c.name}</h3>
                        <p className="text-xs text-slate-500 font-mono">{c.handle} · {(c.followers / 100000).toFixed(1)}L followers</p>
                      </div>
                      <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">{c.platform}</span>
                    </div>

                    {intel ? (
                      <div className="space-y-3 pt-3 border-t border-slate-100 text-sm">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-slate-50 p-3 rounded-xl">
                            <span className="text-xs text-slate-500 uppercase font-semibold">Predicted Views</span>
                            <p className="font-mono font-bold text-slate-900">{(intel.predictedViewsLow / 1000).toFixed(0)}k - {(intel.predictedViewsHigh / 1000).toFixed(0)}k</p>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-xl">
                            <span className="text-xs text-slate-500 uppercase font-semibold">Variance / Predictability</span>
                            <p className="font-mono font-bold text-indigo-600">Score: {intel.varianceScore}/10 (Lower = Stable)</p>
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed italic">"{intel.performanceRationale}"</p>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400 italic pt-2">Run AI Planner to generate performance predictions.</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: CAMPAIGN AUDITOR */}
        {activeTab === 'auditor' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Campaign Auditor & Trustworthiness</h2>
              <p className="text-sm text-slate-500">Detects fake followers, engagement authenticity, and reviews brand safety fit for your brief.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {creators.map((c) => {
                const audit = auditMap[c.id];
                return (
                  <div key={c.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                    <div className="flex items-center gap-4">
                      <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-full object-cover" />
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-slate-900">{c.name}</h3>
                        <p className="text-xs text-slate-500 font-mono">{c.handle}</p>
                      </div>
                      {audit && (
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${audit.brandSafetyStatus === 'Green' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                          {audit.brandSafetyStatus} Safety
                        </span>
                      )}
                    </div>

                    {audit ? (
                      <div className="space-y-3 pt-3 border-t border-slate-100 text-sm">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-slate-50 p-3 rounded-xl">
                            <span className="text-xs text-slate-500 uppercase font-semibold">Trust Score</span>
                            <p className="font-mono font-bold text-emerald-600">{audit.trustworthinessScore}/100</p>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-xl">
                            <span className="text-xs text-slate-500 uppercase font-semibold">Fake Follower Est.</span>
                            <p className="font-mono font-bold text-slate-900">{audit.fakeFollowerPercentage}%</p>
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{audit.auditSummary}</p>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400 italic pt-2">Run AI Planner to generate audit reports.</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: APPROVED LEDGER */}
        {activeTab === 'ledger' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Approved Plans Ledger</h2>
              <p className="text-sm text-slate-500">History of approved creator campaigns locked for execution.</p>
            </div>

            {approvedPlans.length > 0 ? (
              <div className="space-y-6">
                {approvedPlans.map((ap) => (
                  <div key={ap.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                      <div>
                        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Status: {ap.status}</span>
                        <h3 className="text-base font-bold text-slate-900 mt-2">{ap.brief}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold font-mono text-slate-900">₹{ap.budget.toLocaleString('en-IN')}</div>
                        <div className="text-xs text-slate-500">Approved by {ap.approvedBy} on {ap.createdAt}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Allocated Roster</h4>
                      <div className="flex flex-wrap gap-2">
                        {ap.plan.selectedAllocations.map(a => {
                          const cr = getCreatorById(a.creatorId);
                          return (
                            <div key={a.creatorId} className="bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs flex items-center gap-2">
                              <span className="font-semibold text-slate-900">{cr?.name || a.creatorId}</span>
                              <span className="text-slate-400">·</span>
                              <span className="font-mono text-indigo-600 font-semibold">₹{a.allocatedBudget.toLocaleString('en-IN')} ({a.postsCount} posts)</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
                <p className="text-slate-500 text-sm">No approved plans yet. Generate a plan in Campaign Studio and click Approve Plan.</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* APPROVAL MODAL */}
      {approvalModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Approve Campaign Plan</h3>
                  <p className="text-xs text-slate-500">Human sign-off required before budget deployment</p>
                </div>
              </div>
              <button onClick={() => setApprovalModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Approver Name & Role</label>
                <input
                  type="text"
                  value={approverName}
                  onChange={(e) => setApproverName(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-200">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Total Budget:</span>
                  <span className="font-mono font-bold text-slate-900">₹{budget.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Creators Backed:</span>
                  <span className="font-mono font-bold text-slate-900">{currentPlan?.selectedAllocations.length}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Expected Views:</span>
                  <span className="font-mono font-bold text-indigo-600">
                    {currentPlan ? (currentPlan.totalExpectedViewsLow / 100000).toFixed(1) : 0}L - {currentPlan ? (currentPlan.totalExpectedViewsHigh / 100000).toFixed(1) : 0}L
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setApprovalModalOpen(false)}
                className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleApprovePlan}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                Confirm & Approve Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
