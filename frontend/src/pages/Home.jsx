import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { 
  FaGlobeAsia,
  FaCarrot,
  FaShip,
  FaRegGem,
  FaUsers,
  FaBalanceScale,
  FaRegCheckCircle,
  FaArrowRight,
  FaStar
} from "react-icons/fa"

function Home() {
  const navigate = useNavigate()
  const [animatedStats, setAnimatedStats] = useState(false)

  useEffect(() => {
    setAnimatedStats(true)
  }, [])

  const stats = [
    { label: 'Global Partners', value: '45+', icon: FaGlobeAsia },
    { label: 'Vegetable Varieties', value: '120+', icon: FaCarrot },
    { label: 'Annual Volume', value: '25K MT', icon: FaShip },
    { label: 'Countries', value: '18', icon: FaGlobeAsia }
  ]

  const features = [
    { icon: FaRegGem, title: 'Premium Quality', desc: 'Export grade A vegetables from certified farms' },
    { icon: FaBalanceScale, title: 'Fair Trade', desc: 'Direct sourcing, competitive pricing' },
    { icon: FaUsers, title: '24/7 Support', desc: 'Dedicated account managers' },
    { icon: FaRegCheckCircle, title: 'Certified', desc: 'Phytosanitary & organic documentation' }
  ]

  const testimonials = [
    { 
      name: 'Karthik Raja', 
      role: 'Importer, Chennai', 
      quote: 'Consistent quality and seamless logistics. Trusted partner.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    { 
      name: 'Rajesh Patel', 
      role: 'Wholesaler, Mumbai', 
      quote: 'Great quality vegetables and smooth documentation.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/45.jpg'
    },
    { 
      name: 'Somu', 
      role: 'Buyer, Coimbatore', 
      quote: 'Fresh vegetables and reliable shipping every time.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/52.jpg'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="hero min-h-[600px] bg-gradient-to-br from-green-50 via-white to-green-50">

        <div className="hero-content flex-col lg:flex-row max-w-7xl mx-auto px-4 gap-12">

          <div className="flex-1 text-center lg:text-left">

            <h1 className="text-5xl font-bold text-gray-800 mb-6 animate-fadeInUp">
              Fresh Vegetables <br />
              <span className="text-green-600">Global Trade Partner</span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 animate-fadeInUp delay-200">
              Direct sourcing from farms worldwide. Premium quality vegetables for importers and exporters.
            </p>

            <button
              onClick={() => navigate('/importers')}
              className="btn bg-green-600 text-white hover:bg-green-700 px-8 transition-all duration-300 hover:scale-105"
            >
              Start Importing <FaArrowRight className="ml-2"/>
            </button>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center transition duration-300 transform hover:scale-110"
                >
                  <stat.icon className="text-3xl text-green-600 mx-auto mb-2"/>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>

          </div>

          {/* Images */}
          <div className="flex-1 grid grid-cols-2 gap-4">

            <div className="overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400"
                className="w-full h-40 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            <div className="overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400"
                className="w-full h-40 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            <div className="overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1518843875459-f738682238a6?w=400"
                className="w-full h-40 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            <div className="overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=400"
                className="w-full h-40 object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

          </div>

        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-green-50">

        <div className="max-w-7xl mx-auto px-4 text-center">

          <h2 className="text-4xl font-bold mb-10">Why Traders Choose Us</h2>

          <div className="grid md:grid-cols-4 gap-8">

            {features.map((feature, index) => (
              <div
                key={index}
                className="card bg-white shadow-lg p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <feature.icon className="text-4xl text-green-600 mx-auto mb-4 transition-transform duration-300 hover:scale-125"/>
                <h3 className="font-bold text-lg">{feature.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{feature.desc}</p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-4 text-center">

          <h2 className="text-4xl font-bold mb-12">Trusted by Importers</h2>

          <div className="grid md:grid-cols-3 gap-6">

            {testimonials.map((t, index) => (
              <div
                key={index}
                className="card bg-white shadow-lg p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              >

                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={t.image}
                    className="w-12 h-12 rounded-full transition-transform duration-300 hover:scale-110"
                  />
                  <div>
                    <h3 className="font-bold">{t.name}</h3>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>

                <p className="text-gray-600 italic mb-3">
                  "{t.quote}"
                </p>

                <div className="flex justify-center gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400"/>
                  ))}
                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-green-700 py-16 text-center text-white">

        <h2 className="text-4xl font-bold mb-4">
          Ready to Start Trading?
        </h2>

        <p className="mb-8">
          Join our global vegetable trade network
        </p>

        <div className="flex justify-center gap-4">

          <button
            onClick={() => navigate('/importers')}
            className="btn bg-white text-green-700 hover:scale-105 transition"
          >
            Become Importer
          </button>

          <button
            onClick={() => navigate('/exporters')}
            className="btn btn-outline border-white text-white hover:bg-white hover:text-green-700 transition"
          >
            Become Exporter
          </button>

        </div>

      </section>
    </>
  )
}

export default Home