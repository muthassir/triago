import { Link } from "react-router-dom"
import { FaTrophy, FaCheckCircle, FaFileAlt, FaShippingFast, FaClipboardList } from "react-icons/fa"

function Import() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
        For Importers
      </h1>

      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        We help global buyers import fresh vegetables directly from trusted farms with
        quality certification and smooth logistics.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Import Process */}
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
          <div className="card-body">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white text-xl">
                1
              </div>
              <h2 className="card-title text-2xl">
                Import Process
              </h2>
            </div>

            <ul className="space-y-4 text-gray-700">

              <li className="flex items-center gap-3">
                <FaClipboardList className="text-green-600"/>
                Submit your requirements
              </li>

              <li className="flex items-center gap-3">
                <FaFileAlt className="text-green-600"/>
                Receive competitive quotes
              </li>

              <li className="flex items-center gap-3">
                <FaCheckCircle className="text-green-600"/>
                Quality inspection & approval
              </li>

              <li className="flex items-center gap-3">
                <FaShippingFast className="text-green-600"/>
                Shipping & export documentation
              </li>

              <li className="flex items-center gap-3">
                <FaCheckCircle className="text-green-600"/>
                Delivery to your destination port
              </li>

            </ul>

            <div className="mt-6">
              <Link
                to="/contact"
                className="btn bg-green-600 hover:bg-green-700 text-white border-none"
              >
                Start Importing
              </Link>
            </div>

          </div>
        </div>


        {/* Benefits */}
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
          <div className="card-body">

            <div className="flex items-center gap-3 mb-6">
              <FaTrophy className="text-3xl text-yellow-500" />
              <h2 className="card-title text-2xl">
                Importer Benefits
              </h2>
            </div>

            <ul className="space-y-4 text-gray-700">

              <li className="flex items-center gap-3">
                <FaCheckCircle className="text-green-600"/>
                Direct sourcing from certified farms
              </li>

              <li className="flex items-center gap-3">
                <FaCheckCircle className="text-green-600"/>
                Competitive wholesale pricing
              </li>

              <li className="flex items-center gap-3">
                <FaCheckCircle className="text-green-600"/>
                Export quality certification
              </li>

              <li className="flex items-center gap-3">
                <FaCheckCircle className="text-green-600"/>
                Flexible order volumes
              </li>

              <li className="flex items-center gap-3">
                <FaCheckCircle className="text-green-600"/>
                Reliable door-to-door logistics
              </li>

            </ul>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Import