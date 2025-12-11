import React from 'react'
import { FaBolt, FaGlobe, FaBoxes, FaMoneyBillWave, FaBuilding, FaUndoAlt } from 'react-icons/fa'

const services = [
  {
    id: 1,
    title: 'Express & Standard Delivery',
    description:
      'We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.',
    Icon: FaBolt,
  },
  {
    id: 2,
    title: 'Nationwide Delivery',
    description:
      'We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.',
    Icon: FaGlobe,
  },
  {
    id: 3,
    title: 'Fulfillment Solution',
    description:
      'We also offer customized service with inventory management support, online order processing, packaging, and after sales support.',
    Icon: FaBoxes,
  },
  {
    id: 4,
    title: 'Cash on Home Delivery',
    description: '100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.',
    Icon: FaMoneyBillWave,
  },
  {
    id: 5,
    title: 'Corporate Service / Contract In Logistics',
    description:
      'Customized corporate services which includes warehouse and inventory management support.',
    Icon: FaBuilding,
  },
  {
    id: 6,
    title: 'Parcel Return',
    description:
      'Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.',
    Icon: FaUndoAlt,
  },
]

const Service = () => {
  return (
    <section className="py-12 px-4 bg-[#03373D] rounded-xl mb-8 mt-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-neutral-50 mb-3">Our Services</h2>
        <p className="text-center text-neutral-50 mb-8 max-w-3xl mx-auto">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From
          personal packages to business shipments — we deliver on time, every time.
        </p>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {services.map((s) => {
            const Icon = s.Icon
            return (
              <div
                key={s.id}
                className="bg-white rounded-lg p-4 sm:p-6 shadow-sm hover:shadow-lg transition-shadow duration-200 hover:bg-[#CAEB66] group flex items-center justify-center text-center h-full"
              >
                <div className="flex flex-col items-center text-center gap-4 max-w-152">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-md bg-gray-100">
                    <Icon className="text-2xl sm:text-3xl text-green-600" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">{s.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 wrap-break-word">{s.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Service
