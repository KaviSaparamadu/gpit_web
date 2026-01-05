import { FaLaptopCode, FaMobileAlt, FaCloud, FaShieldAlt,FaSmile  } from "react-icons/fa";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/*  HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-28 flex flex-col md:flex-row items-center gap-16">

        {/* LEFT CONTENT */}
        <div className="flex-1 animate-fadeInLeft">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Innovative <span className="text-red-600">Software</span>
            <br />
            Solutions for Your Business
          </h1>

          <p className="mt-6 text-lg text-gray-300 max-w-xl animate-fadeIn delay-200">
            We build modern web applications, mobile apps and scalable cloud
            solutions to grow your business faster.
          </p>

          <button
            className="
              mt-8 px-8 py-3 rounded-lg font-semibold
              bg-red-600 text-white
              shadow-lg
              animate-button
              hover:scale-105 hover:bg-red-700
              transition
            "
          >
            Contact Us
          </button>
        </div>

        {/* RIGHT SERVICES */}
        <div className="flex-1 grid gap-6">
          {[
            {
              icon: <FaLaptopCode />,
              title: "Web Application Development",
              desc: "Scalable & high-performance web systems",
              delay: "",
            },
            {
              icon: <FaMobileAlt />,
              title: "Mobile App Development",
              desc: "Android & iOS apps with modern UI/UX",
              delay: "delay-150",
            },
            {
              icon: <FaCloud />,
              title: "Cloud & API Services",
              desc: "Secure cloud infrastructure & integrations",
              delay: "delay-300",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`
                group flex items-center gap-5
                bg-neutral-900 border border-neutral-800
                p-6 rounded-xl
                animate-slideInRight ${item.delay}
                hover:border-red-600 hover:-translate-y-2
                transition-all duration-300
              `}
            >
              <div className="text-red-600 text-4xl group-hover:scale-110 transition">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SECOND SECTION (WHITE) ================= */}
      <section className="bg-white text-black py-24">
        <div className="max-w-7xl mx-auto px-6">

          {/* SECTION TITLE */}
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold">
              Why Choose <span className="text-red-600">Us</span>
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              We deliver reliable, scalable and secure software solutions
              tailored to your business needs.
            </p>
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* CARD 1 */}
            <div className="white-card animate-fadeInUp">
              <FaLaptopCode className="icon" />
              <h3>Modern Technologies</h3>
              <p>Latest frameworks & industry best practices</p>
            </div>

            {/* CARD 2 */}
            <div className="white-card animate-fadeInUp delay-150">
              <FaMobileAlt className="icon" />
              <h3>Cross Platform Apps</h3>
              <p>Single solution for Android & iOS platforms</p>
            </div>

            {/* CARD 3 */}
            <div className="white-card animate-fadeInUp delay-300">
              <FaCloud className="icon" />
              <h3>Cloud Ready</h3>
              <p>Highly scalable & cloud optimized solutions</p>
            </div>

            {/* CARD 4 */}
            <div className="white-card animate-fadeInUp delay-300">
              <FaShieldAlt className="icon" />
              <h3>Secure Systems</h3>
              <p>Enterprise-grade security & data protection</p>
            </div>

          </div>
        </div>
      </section>
      {/* ================= NEW FEATURES SECTION (WHITE) ================= */}
<section className="bg-white text-black py-24">
  <div className="max-w-7xl mx-auto px-6">

    {/* SECTION TITLE */}
    <div className="text-center mb-16 animate-fadeInUp">
      <h2 className="text-4xl font-bold">
        Our <span className="text-red-600">Features</span>
      </h2>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
        Explore the powerful features we offer to make your software stand out.
      </p>
    </div>

    {/* FEATURE CARDS */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* FEATURE 1 */}
      <div className="feature-white-card animate-fadeInUp">
        <div className="feature-white-icon">
          <FaLaptopCode />
        </div>
        <h3 className="mt-4 text-xl font-semibold">High Performance</h3>
        <p className="mt-2 text-gray-600 text-sm">
          Optimized code and architecture for maximum efficiency
        </p>
      </div>

      {/* FEATURE 2 */}
      <div className="feature-white-card animate-fadeInUp delay-150">
        <div className="feature-white-icon">
          <FaMobileAlt />
        </div>
        <h3 className="mt-4 text-xl font-semibold">Responsive Design</h3>
        <p className="mt-2 text-gray-600 text-sm">
          Beautiful layouts that adapt to any device or screen size
        </p>
      </div>

      {/* FEATURE 3 */}
      <div className="feature-white-card animate-fadeInUp delay-300">
        <div className="feature-white-icon">
          <FaCloud />
        </div>
        <h3 className="mt-4 text-xl font-semibold">Cloud Integration</h3>
        <p className="mt-2 text-gray-600 text-sm">
          Seamless cloud solutions for scalability and security
        </p>
      </div>

      {/* FEATURE 4 - User Friendly */}
      <div className="feature-white-card animate-fadeInUp delay-450">
        <div className="feature-white-icon">
          <FaSmile />
        </div>
        <h3 className="mt-4 text-xl font-semibold">User Friendly</h3>
        <p className="mt-2 text-gray-600 text-sm">
          Intuitive interfaces designed for ease of use
        </p>
      </div>

    </div>
  </div>
</section>


    </main>
  );
}
