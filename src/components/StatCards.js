import Button from "./Buttons"
import TimeFilter from './TimeFilter'
import { useState } from 'react'


export default function StatCards() {
    const [selectedTimeRange, setSelectedTimeRange] = useState('3 Days')
  
  const stats = [
    {
      title: 'Purchases',
      count: '0 Purchases',
      amount: '0.00 INR',
      icon: '📄',
      color: 'bg-blue-100',
      border: " md:border-r-2 border-gray-300"
    },
    {
      title: 'Redemptions',
      count: '0 Redemptions',
      amount: '0.00 INR',
      icon: '📦',
      color: 'bg-green-100',
      border: " md:border-r-2 border-gray-300"

    },
    {
      title: 'Rejected Transactions',
      count: '0 Rej. Transactions',
      amount: '0.00 INR',
      icon: '❌',
      color: 'bg-red-100',
      border: " md:border-r-2 border-gray-300"
    },
    {
      title: 'SIP Rejections',
      count: '0 SIP Rejections',
      amount: '0.00 INR',
      icon: '📊',
      color: 'bg-yellow-100',
      border: " md:border-r-2 border-gray-300"
    },
    {
      title: 'New SIP',
      count: '0 New SIP',
      amount: '0.00 INR',
      icon: '📈',
      color: 'bg-purple-100'
    }
  ]

  return (
    <>
    <div  className="  bg-white rounded-xl shadow-sm p-4 border border-gray-100 ">

       <TimeFilter 
          selectedTimeRange={selectedTimeRange} 
          onTimeRangeChange={setSelectedTimeRange} 
        />
    <div className="grid  mt-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat, index) => (
        <div key={index} className={`bg-white w-full  ${stat.border} p-4`} >
          <div className="flex items-start mb-3 justify-start gap-4">
            <div className={`w-24 h-12  ${stat.color} rounded-lg flex  items-center justify-center text-xl`}>
              {stat.icon}
            </div>
            {/* <Button>View Report</Button> */}
          <div className="mb-2   w-full">
            {/* <div className="text-sm font-medium text-gray-600">{stat.title}</div> */}
            <h2 className="text-sm  font-semibold text-gray-900  ">{stat.count}</h2>
            <hr className=" bg-gray-400 h-[2px] w-full mt-2 mb-2"/>
            <h2 className="text-sm text-gray-500 font-bold">{stat.amount}</h2>
          </div>
          </div>

        </div>
      ))}
    </div>
    </div>
    </>
  )
}
