import { useState } from 'react';
import { History, MessageSquare, ShieldCheck, Users } from 'lucide-react';

const VERSIONS = [
  {
    id: 'v2.1',
    label: 'Version 2.1',
    status: 'Current draft',
    date: 'Updated Dec 2026',
    author: 'Elena R.',
    note: 'Clarified password rotation example in Lesson 3 and added a quick check.',
  },
  {
    id: 'v2.0',
    label: 'Version 2.0',
    status: 'Active release',
    date: 'Published Oct 2026',
    author: 'Marcus T.',
    note: 'Updated annual privacy policy references while keeping learner links intact.',
  },
  {
    id: 'v1.4',
    label: 'Version 1.4',
    status: 'Archived',
    date: 'Published Mar 2026',
    author: 'Priya S.',
    note: 'Preserved for backward compatibility and historical course audit records.',
  },
];

export function CollaborationMockup() {
  const [selectedVersion, setSelectedVersion] = useState('v2.1');
  const current = VERSIONS.find((v) => v.id === selectedVersion) ?? VERSIONS[0];

  return (
    <div className="rounded-2xl border border-[#EAECEF] bg-white shadow-[0_12px_36px_rgba(16,27,53,0.06)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAECEF] bg-[#F8FAFC] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <Users className="h-4 w-4 text-[#247812]" />
          <span className="font-display text-[14px] font-semibold text-[#101B35]">
            Shared Workspace · Compliance &amp; People Ops
          </span>
        </div>
        <span className="text-[12px] text-[#64748B]">3 contributors · Review active</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Contributors & Review */}
        <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-[#EAECEF] p-5 space-y-5">
          <div>
            <h4 className="text-[12px] font-semibold text-[#64748B]">Project permissions</h4>
            <div className="mt-2.5 space-y-2">
              {[
                { name: 'Elena R.', role: 'Course Owner', access: 'Edit & Publish' },
                { name: 'Marcus T.', role: 'Instructional Designer', access: 'Edit' },
                { name: 'Priya S.', role: 'Legal Reviewer', access: 'Comment' },
              ].map((member) => (
                <div
                  key={member.name}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[#EAECEF] px-3 py-2 text-[13px]"
                >
                  <div>
                    <div className="font-medium text-[#101B35]">{member.name}</div>
                    <div className="text-[11px] text-[#64748B]">{member.role}</div>
                  </div>
                  <span className="text-[11.5px] font-medium text-[#247812] whitespace-nowrap">
                    {member.access}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg bg-[#F8FAFC] border border-[#EAECEF] p-3.5">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#101B35]">
              <MessageSquare className="h-3.5 w-3.5 text-[#42BC24]" />
              <span>Latest review note</span>
            </div>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#64748B]">
              “Lesson 3 wording looks clear now. Safe to keep Version 2.0 live until the quarterly
              rollout date.”
            </p>
            <div className="mt-2 text-[11px] text-[#64748B]">Priya S. · Compliance Review</div>
          </div>
        </div>

        {/* Version History */}
        <div className="md:col-span-7 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-[#247812]" />
                <h4 className="font-display text-[14px] font-semibold text-[#101B35]">
                  Course Version History
                </h4>
              </div>
              <span className="text-[12px] text-[#64748B]">Backward compatible</span>
            </div>

            <div className="mt-3.5 space-y-2">
              {VERSIONS.map((ver) => {
                const active = ver.id === selectedVersion;
                return (
                  <button
                    key={ver.id}
                    type="button"
                    onClick={() => setSelectedVersion(ver.id)}
                    className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-[#42BC24] bg-[#F0FBEF]/55'
                        : 'border-[#EAECEF] bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-[13.5px] font-semibold text-[#101B35] tabular-nums">
                        {ver.label}
                      </span>
                      <span className="text-[12px] text-[#64748B]">
                        {ver.status} · {ver.date}
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] text-[#64748B]">{ver.note}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#EAECEF] bg-[#F8FAFC] px-3.5 py-2.5 text-[12px] text-[#101B35]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#42BC24] mt-0.5" />
            <span>
              Selected <span className="font-semibold tabular-nums">{current.label}</span> by{' '}
              {current.author}. Earlier course versions remain preserved so updates do not break
              existing learning records.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
