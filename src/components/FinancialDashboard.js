'use client'

import { useState } from 'react'
import TopNavigation from './TopNavigation'
import Cards from './Cards'
import StatCards from './StatCards'
import ChartsSection from './ChartsSection'
 
export default function FinancialDashboard() {

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavigation />
      <div className="container mx-auto px-4 py-6 space-y-6">
        <Cards />
        <StatCards />
       
        <ChartsSection />
      </div>
    </div>
  )
}
