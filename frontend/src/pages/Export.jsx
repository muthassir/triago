import { Link } from "react-router-dom"
import { 
  FaHandshake,
  FaRegGem,
  FaUsers,
  FaRecycle,
  FaRegCheckCircle,
  FaGlobeAsia
} from "react-icons/fa"

function Export() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4 text-center">
        For Exporters
      </h1>

      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        Partner with us to supply fresh vegetables to global buyers. 
        We connect trusted producers with international importers.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Partner Section */}
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
          <div className="card-body">

            <div className="flex items-center gap-3 mb-6">
              <FaHandshake className="text-4xl text-green-600" />
              <h2 className="card-title text-2xl">
                Partner With Us
              </h2>
            </div>

            <p className="text-gray-600 mb-4">
              We work with reliable farmers and exporters to supply premium vegetables worldwide.
            </p>

            <ul className="space-y-4 text-gray-700">

              <li className="flex items-center gap-3">
                <FaRegGem className="text-green-600"/>
                Fair and transparent pricing
              </li>

              <li className="flex items-center gap-3">
                <FaUsers className="text-green-600"/>
                Regular international orders
              </li>

              <li className="flex items-center gap-3">
                <FaRecycle className="text-green-600"/>
                Technical and logistics support
              </li>

              <li className="flex items-center gap-3">
                <FaRegCheckCircle className="text-green-600"/>
                Assistance with export documentation
              </li>

            </ul>

            <div className="mt-6">
              <Link
                to="/contact"
                className="btn bg-green-600 hover:bg-green-700 text-white border-none"
              >
                Join as Exporter
              </Link>
            </div>

          </div>
        </div>


        {/* Requirements Section */}
        <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
          <div className="card-body">

            <div className="flex items-center gap-3 mb-6">
              <FaGlobeAsia className="text-4xl text-blue-600" />
              <h2 className="card-title text-2xl">
                Exporter Requirements
              </h2>
            </div>

            <ul className="space-y-4 text-gray-700">

              <li className="flex items-center gap-3">
                ✓ Minimum 3–5 years export or farming experience
              </li>

              <li className="flex items-center gap-3">
                ✓ Quality and safety certifications
              </li>

              <li className="flex items-center gap-3">
                ✓ Organic certification (preferred but optional)
              </li>

              <li className="flex items-center gap-3">
                ✓ Consistent production capacity
              </li>

              <li className="flex items-center gap-3">
                ✓ Ability to meet international export standards
              </li>

            </ul>

          </div>
        </div>

      </div>

    </div>
  )
}

export default Export