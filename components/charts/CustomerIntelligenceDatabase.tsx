'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import {
  PROPOSITION_CONFIGS,
  CUSTOMER_DATABASE_SUBTITLE,
  getPropositionData,
  isLinkColumn,
  renderCellLink,
  type PropositionConfig,
} from '@/lib/tenant-customer-intelligence-data'

interface AccordionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Accordion({ title, isOpen, onToggle, children }: AccordionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

function PropositionTable({ config }: { config: PropositionConfig }) {
  const { rows } = getPropositionData(config.sheetKey)
  const allColumns = config.groups.flatMap(g => g.columns)

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th
              rowSpan={2}
              className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[60px] align-bottom"
            >
              S.No.
            </th>
            {config.groups.map(group => (
              <th
                key={group.label}
                colSpan={group.columns.length}
                className="border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black"
                style={{ backgroundColor: group.headerColor }}
              >
                {group.label}
              </th>
            ))}
          </tr>
          <tr>
            {config.groups.map(group =>
              group.columns.map(column => (
                <th
                  key={column}
                  className="border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px] whitespace-normal"
                  style={{ backgroundColor: group.columnColor }}
                >
                  {column}
                </th>
              ))
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">
                {index + 1}
              </td>
              {allColumns.map(column => {
                const value = row[column] || '—'
                const href = isLinkColumn(column) ? renderCellLink(column, value) : null

                return (
                  <td
                    key={column}
                    className="border border-gray-300 px-3 py-2 text-sm text-black align-top"
                  >
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline break-all"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openProposition, setOpenProposition] = useState<number | null>(1)

  const toggleProposition = (id: number) => {
    setOpenProposition(openProposition === id ? null : id)
  }

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-2">
        {title || 'Customer Intelligence Database'}
      </h2>
      <p className="text-sm text-gray-700 mb-6 leading-relaxed">
        {CUSTOMER_DATABASE_SUBTITLE}
      </p>

      {PROPOSITION_CONFIGS.map(config => (
        <Accordion
          key={config.id}
          title={config.title}
          isOpen={openProposition === config.id}
          onToggle={() => toggleProposition(config.id)}
        >
          <PropositionTable config={config} />
        </Accordion>
      ))}
    </div>
  )
}
