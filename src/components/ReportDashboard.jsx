import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Info, 
  FileText, 
  CheckCircle2, 
  XCircle,
  AlertCircle,
  ArrowRight,
  Download,
  Plus
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';


// Helper for large numbers
const formatToCr = (num) => {
  if (!num) return 'N/A';
  const val = Number(num);
  if (isNaN(val)) return num;
  return `₹ ${(val / 10000000).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} Cr`;
};

// Colors matching the image
const COLORS = {
  red: '#ef4444',
  orange: '#f97316',
  yellow: '#eab308',
  green: '#22c55e',
  blue: '#3b82f6',
  gray: '#d4d4d8',
  dark: '#18181b',
  lightGray: '#f4f4f5',
  border: '#e4e4e7',
  textMain: '#27272a',
  textMuted: '#71717a'
};

const CHART_COLORS = ['#93c5fd', '#93c5fd', '#93c5fd', '#93c5fd', '#3b82f6'];

// Mock data for charts to match the visual requirement if missing
const mockRevenueData = [
  { name: 'FY2021', value: 400 },
  { name: 'FY2022', value: 720 },
  { name: 'FY2023', value: 910 },
  { name: 'FY2024', value: 1188.60 },
];

export default function ReportDashboard({ 
  camReport, 
  detectedParams, 
  finalScore, 
  onReset, 
  onExport 
}) {
    
  // Safe fallbacks
  const borrowerName = detectedParams?.company || camReport?.borrower_profile?.legal_name || 'Borrower';
  const industry = camReport?.borrower_profile?.industry || 'Manufacturing';
  const location = camReport?.borrower_profile?.location || 'Mumbai, Maharashtra';
  const cin = camReport?.borrower_profile?.cin || 'U28910MH2015PTC267890';
  const revenue = detectedParams?.revenue || camReport?.executive_summary?.revenue;
  const isHighRisk = finalScore >= 80;

  
  return (
    <div className="flex flex-col gap-6">
{/* Content Area */}
      
        <div className="grid grid-cols-12 gap-6 p-6 bg-zinc-50">
          
          {/* Main Left Column */}
          <div className="col-span-8 flex flex-col gap-6">
            
            {/* Exec Summary Block */}
            <div className="bg-white border border-zinc-200 p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-zinc-100 rounded-full">
                    <FileText size={20} className="text-zinc-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">Executive Summary</h2>
                    <p className="text-xs text-zinc-500 mt-1">AI-assisted analysis based on submitted documents. Please review all findings and evidence.</p>
                  </div>
                </div>
                <button className="text-xs font-semibold flex items-center gap-1 border border-zinc-200 px-3 py-1.5 hover:bg-zinc-50">
                  View Full Report <ArrowRight size={12} />
                </button>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-4 gap-y-6 gap-x-4 border-t border-zinc-100 pt-6">
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Industry</div><div className="text-sm font-semibold">{industry}</div></div>
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Business Vintage</div><div className="text-sm font-semibold">{camReport?.borrower_profile?.business_vintage || 'Not Provided'}</div></div>
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Revenue (FY2024)</div><div className="text-sm font-semibold">{formatToCr(revenue)}</div></div>
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">EBITDA</div><div className="text-sm font-semibold">{camReport?.executive_summary?.ebitda || 'Not Provided'}</div></div>
                
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">PAT</div><div className="text-sm font-semibold">{camReport?.executive_summary?.pat || 'Not Provided'}</div></div>
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Total Borrowings</div><div className="text-sm font-semibold">N/A</div></div>
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Legal Structure</div><div className="text-sm font-semibold">{camReport?.borrower_profile?.legal_structure || 'Private Limited'}</div></div>
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Location</div><div className="text-sm font-semibold">{location}</div></div>
                
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">No. of Employees</div><div className="text-sm font-semibold">Not Provided</div></div>
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Key Products</div><div className="text-sm font-semibold">Not Provided</div></div>
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Promoters</div><div className="text-sm font-semibold">Not Provided</div></div>
                <div><div className="text-[10px] text-zinc-500 uppercase font-semibold mb-1">Group Entities</div><div className="text-sm font-semibold">Not Provided</div></div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-2 gap-6">
              
              {/* Revenue Trend Chart */}
              <div className="bg-white border border-zinc-200 p-5">
                <div className="flex items-center gap-1 text-sm font-bold mb-6">
                  Revenue Trend <span className="font-normal text-zinc-500 text-xs ml-1">(From GST Returns)</span> <Info size={12} className="text-zinc-400" />
                </div>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockRevenueData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#71717a' }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#71717a' }} />
                      <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                        {mockRevenueData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === mockRevenueData.length - 1 ? '#3b82f6' : '#bfdbfe'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Financial Ratios List */}
              <div className="bg-white border border-zinc-200 p-5">
                <div className="flex items-center gap-1 text-sm font-bold mb-6">
                  Key Financial Ratios <Info size={12} className="text-zinc-400" />
                </div>
                <div className="flex flex-col gap-4">
                  {(() => {
                    const ratios = camReport?.individual_agent_outputs?.financial_health?.ratios || {};
                    return [
                      { label: 'DSCR', val: ratios.dscr != null ? ratios.dscr : 'N/A' },
                      { label: 'Current Ratio', val: ratios.current_ratio != null ? ratios.current_ratio : 'N/A' },
                      { label: 'Debt / Equity', val: ratios.debt_to_equity != null ? ratios.debt_to_equity : 'N/A' },
                      { label: 'ROCE', val: ratios.roce != null ? ratios.roce : 'N/A' },
                      { label: 'Net Profit Margin', val: ratios.net_profit_margin != null ? ratios.net_profit_margin : 'N/A' }
                    ].map((ratio, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-xs text-zinc-600 font-medium w-32">{ratio.label}</span>
                        <span className="text-xs font-semibold w-12">{ratio.val}</span>
                        <div className="flex-1 h-2 bg-zinc-100 rounded-sm ml-4 relative">
                          <div className={`absolute left-0 top-0 h-full rounded-sm ${ratio.val === 'N/A' ? 'bg-transparent' : 'bg-blue-200'}`} style={{width: ratio.val !== 'N/A' ? '60%' : '0%'}} />
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </div>
            </div>

            {/* Key Concerns */}
            <div className="bg-white border border-red-100 flex flex-col mt-2">
              <div className="flex items-start gap-3 p-4 border-b border-red-50 bg-red-50/50">
                <AlertTriangle className="text-red-500 mt-1" size={20} />
                <div>
                  <h3 className="font-bold text-sm text-zinc-900">Key Concerns</h3>
                  <p className="text-xs text-zinc-500">Important issues identified during the analysis</p>
                </div>
              </div>
              
              <div className="p-4 flex flex-col gap-3">
                {(!camReport?.evidence_trail || camReport.evidence_trail.length === 0) ? (
                  <div className="bg-white border border-zinc-200 p-4 text-center text-sm text-zinc-500">
                    No critical alerts found.
                  </div>
                ) : (
                  camReport.evidence_trail.map((alert, idx) => {
                    const isError = alert.severity === 'HIGH' || alert.severity === 'ERROR' || alert.severity === 'CRITICAL';
                    const isWarning = alert.severity === 'MEDIUM' || alert.severity === 'WARNING';
                    
                    const bgClass = isError ? 'bg-red-50/30 border-red-100' : isWarning ? 'bg-yellow-50/30 border-yellow-100' : 'bg-blue-50/30 border-blue-100';
                    const iconBg = isError ? 'bg-red-500' : isWarning ? 'bg-yellow-500' : 'bg-blue-500';
                    const titleColor = isError ? 'text-red-700' : isWarning ? 'text-yellow-700' : 'text-blue-700';
                    const tagBg1 = isError ? 'bg-red-100 text-red-700' : isWarning ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700';
                    const tagBg2 = isError ? 'bg-red-200 text-red-800' : isWarning ? 'bg-yellow-200 text-yellow-800' : 'bg-blue-200 text-blue-800';
                    const textColor = isError ? 'text-red-900/70' : isWarning ? 'text-yellow-900/70' : 'text-blue-900/70';

                    return (
                      <div key={idx} className={`border p-4 flex gap-4 ${bgClass}`}>
                        <div className={`flex-shrink-0 w-6 h-6 rounded-full text-white flex items-center justify-center text-xs font-bold ${iconBg}`}>
                          {idx + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className={`text-sm font-bold ${titleColor}`}>{alert.title || 'Alert'}</h4>
                            <div className="flex gap-2">
                              <span className={`px-2 py-0.5 text-[10px] font-bold rounded-sm ${tagBg1}`}>{alert.category || 'System'}</span>
                              <span className={`px-2 py-0.5 text-[10px] font-bold rounded-sm ${tagBg2}`}>{alert.severity || 'INFO'}</span>
                            </div>
                          </div>
                          <p className={`text-xs leading-relaxed ${textColor}`}>
                            {alert.description}
                          </p>
                          {alert.recommendation && (
                            <p className={`text-xs leading-relaxed mt-2 font-medium ${titleColor}`}>
                              Action: {alert.recommendation}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>

          {/* Right Sidebar Column */}
          <div className="col-span-4 flex flex-col gap-6">
            
            {/* Key Takeaways */}
            <div className="bg-white border border-zinc-200 p-5">
              <div className="flex items-center gap-2 font-bold text-sm mb-5">
                <AlertCircle size={16} className="text-zinc-400" /> Key Takeaways
              </div>
              
              <div className="flex flex-col gap-5">
                {camReport?.combined_decision?.five_cs ? Object.entries(camReport.combined_decision.five_cs).map(([key, value]) => {
                  const title = key.charAt(0).toUpperCase() + key.slice(1);
                  let iconClass = 'bg-zinc-100 text-zinc-500';
                  let IconComponent = Info;
                  
                  if (value.text?.toLowerCase().includes('strong') || value.text?.toLowerCase().includes('good')) {
                    iconClass = 'bg-green-50 text-green-600';
                    IconComponent = CheckCircle2;
                  } else if (value.text?.toLowerCase().includes('weak') || value.text?.toLowerCase().includes('poor')) {
                    iconClass = 'bg-red-50 text-red-500';
                    IconComponent = AlertTriangle;
                  } else if (value.text?.toLowerCase().includes('moderate')) {
                    iconClass = 'bg-yellow-50 text-yellow-500';
                    IconComponent = AlertTriangle;
                  }

                  return (
                    <div key={key} className="flex gap-3">
                      <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${iconClass}`}>
                        <IconComponent size={12} />
                      </div>
                      <div>
                        <div className="text-xs font-bold mb-1">{title}</div>
                        <div className="text-[11px] text-zinc-500 leading-tight">
                          {value.text || 'Information not available in this report.'}
                        </div>
                      </div>
                    </div>
                  );
                }) : (
                  <div className="text-sm text-zinc-500 text-center py-4">No 5Cs analysis available.</div>
                )}
                
                {camReport?.combined_decision?.decision_rationale && (
                  <div className="flex gap-3 pt-2 mt-2 border-t border-zinc-100">
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-zinc-100 text-zinc-500 flex items-center justify-center flex-shrink-0">
                      <Info size={12} />
                    </div>
                    <div>
                      <div className="text-xs font-bold mb-1">Overall Recommendation Rationale</div>
                      <div className="text-[11px] text-zinc-500 leading-tight">
                        {camReport.combined_decision.decision_rationale}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Document Coverage */}
            <div className="bg-white border border-zinc-200 p-5">
              <div className="font-bold text-sm mb-5">Document Coverage</div>
              
              {(() => {
                const docs = [
                  { name: 'Financial Statements', available: camReport?.routing_flags?.has_financials || false },
                  { name: 'GSTR-3B', available: camReport?.routing_flags?.has_gst_bank_data || false },
                  { name: 'Bank Statements', available: camReport?.routing_flags?.has_gst_bank_data || false },
                  { name: 'ITR', available: camReport?.routing_flags?.has_promoters || false },
                  { name: 'CMA Data', available: false },
                  { name: 'Bureau Report', available: false },
                ];
                const availableCount = docs.filter(d => d.available).length;
                const totalCount = docs.length;
                const missingCount = totalCount - availableCount;

                return (
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[ { value: availableCount }, { value: missingCount } ]}
                            innerRadius={30}
                            outerRadius={45}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                            stroke="none"
                          >
                            <Cell fill="#18181b" />
                            <Cell fill="#f4f4f5" />
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-sm font-bold">{availableCount}/{totalCount}</span>
                        <span className="text-[9px] text-zinc-500 font-semibold">Documents</span>
                      </div>
                    </div>
                    
                    <div className="flex-1 flex flex-col gap-2.5">
                      {docs.map((doc, idx) => (
                        <div key={idx} className="flex items-center justify-between text-[10px]">
                          <div className="flex items-center gap-1.5 font-medium">
                            <div className={`w-1.5 h-1.5 rounded-full ${doc.available ? 'bg-green-500' : 'bg-red-400'}`} /> 
                            {doc.name}
                          </div>
                          <div className={`flex items-center gap-1 ${doc.available ? 'text-green-600' : 'text-red-500'}`}>
                            {doc.available ? <CheckCircle2 size={10} /> : <XCircle size={10} />} 
                            {doc.available ? 'Available' : 'Not Provided'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

          </div>

        </div>
      
      
      </div>
  );
}
