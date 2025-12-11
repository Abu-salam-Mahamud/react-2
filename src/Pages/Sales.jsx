import React from 'react'
import liveTracking from '../assets/live-tracking.png'
import safeDelivery from '../assets/safe-delivery.png'

const features = [
  {
    id: 1,
    title: 'Live Parcel Tracking',
    desc:
      "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
    img: liveTracking,
  },
  {
    id: 2,
    title: '100% Safe Delivery',
    desc:
      'We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.',
    img: safeDelivery,
  },
  {
    id: 3,
    title: '24/7 Call Center Support',
    desc:
      'Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.',
    img: safeDelivery,
  },
]

const Sales = () => {
  return (
    <section className="py-10 px-3 sm:px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto flex flex-col gap-3">
        {features.map((f) => (
          <article
            key={f.id}
            className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col md:flex-row items-stretch gap-0"
          >

            <div className="w-full md:w-1/2 flex items-center justify-center md:justify-start p-2 md:p-2 md:pl-6 order-1 pt-2 md:pt-0">
              <img
                src={f.img}
                alt={f.title}
                style={{ width: 200, height: 200 }}
                className="object-contain"
              />
            </div>
            {/* mobile divider removed - keep vertical divider on md+ only */}
            <div className="w-full md:w-1/1 p-3 md:p-3 flex flex-col justify-center md:border-l md:border-dashed md:border-black md:pl-4 order-2 text-center md:text-left">
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3">{f.title}</h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{f.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Sales
