import React from 'react';

function Flowchart() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8">
      {/* Main Flow Container */}
      <div className="relative flex flex-col items-center">

        {/* Main Oval */}
        <div className="bg-purple-200 text-gray-800 px-6 py-2 rounded-full shadow-md font-medium">
          Main
        </div>

        {/* Connector Line 1 */}
        {/* The dotted line for the annotation will originate from this segment */}
        <div className="relative w-0.5 h-8 bg-gray-700 my-1">
          {/* Annotation and its Dotted Connector Line */}
          <div className="absolute left-full top-1/2 -translate-y-1/2 flex items-center ml-2"> {/* ml-2 for gap from main line */}
            <div className="w-16 border-t-2 border-dotted border-gray-400"></div> {/* The dotted line */}
            <div className="ml-2 border-2 border-dotted border-gray-400 p-4 text-gray-800 bg-white shadow-sm whitespace-nowrap">
              <p className="font-semibold text-sm">Hello World Flowgorithm</p>
              <p className="font-semibold text-sm">Flowchart</p>
              <p className="text-xs">www.TestingDocs.com</p>
            </div>
          </div>
        </div>

        {/* Output Parallelogram */}
        {/* Skew the container, then un-skew the text */}
        <div className="relative bg-green-200 shadow-md transform skew-x-[-15deg] px-8 py-3 text-gray-800 font-medium">
          <div className="transform skew-x-[15deg]">
            Output "Hello, World!"
          </div>
        </div>

        {/* Connector Line 2 */}
        <div className="w-0.5 h-8 bg-gray-700 my-1"></div>

        {/* End Oval */}
        <div className="bg-purple-200 text-gray-800 px-6 py-2 rounded-full shadow-md font-medium">
          End
        </div>
      </div>
    </div>
  );
}

export default Flowchart;