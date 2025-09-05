export default function TimeFilter({ selectedTimeRange, onTimeRangeChange }) {
  const timeRanges = ['3 Days', '7 Days', '10 Days', '30 Days']

  return (
    <>
    <div className="flex ">
      {timeRanges.map((range) => (
        <button
          key={range}
          onClick={() => onTimeRangeChange(range)}
          className={`px-4 py-2  text-sm font-medium transition-colors ${
            selectedTimeRange === range
              ? 'bg-[#fcb5b5] border border-red-400 text-red-500  font-semibold hover:bg-red-600 cursor-pointer  hover:text-white transition-colors duration-200 '
              : 'bg-white text-gray-600 hover:bg-gray-50 border border-red-300'
          }`}
        >
          {range}
        </button>
      ))}
    </div>
    </>
  )
}
