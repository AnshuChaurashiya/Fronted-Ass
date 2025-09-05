import Button from "./Buttons";

export default function Cards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* AUM Card */}
      <div className="bg-white rounded-xl relative shadow-sm p-6 border border-gray-100">
        <div className=" relative flex flex-col justify-center items-center">
          <h3 className="text-lg font-semibold text-gray-700">Current AUM</h3>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">12.19 Cr</h1>
          <div className="flex items-center text-green-600 text-sm">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
            +0.77% MoM
          </div>
        </div>

        <div className="  sm:absolute   md:right-2  md:h-full  md:top-0 py-5 flex md:flex-col justify-between items-center">
          <Button>View Report</Button>

          <button className="text-green-600 text-sm font-medium cursor-pointer hover:text-green-700 flex items-center">
            View Trend
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* SIP Card */}

      <div className="bg-white rounded-xl relative shadow-sm p-6 border border-gray-100 ">
        <div className=" relative flex flex-col justify-center items-center">
          <h3 className="text-lg font-semibold text-gray-700">Current SIP</h3>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">1.39 Lakh</h1>
          <div className="flex items-center text-green-600 text-sm">
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
            +0.77% MoM
          </div>
        </div>

        <div className="  md:absolute   md:right-2  md:h-full  md:top-0 py-5 flex md:flex-col justify-between items-center">
          <Button>View Report</Button>

          <button className="text-green-600 text-sm font-medium cursor-pointer hover:text-green-700 flex items-center">
            View Trend
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
