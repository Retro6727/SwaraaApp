import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const Pricing = () => {
  const [expandedFaq, setExpandedFaq] = React.useState(null);
  
  const faqs = [
    {q: "Can I change my plan later?", a: "Yes, you can upgrade or downgrade at any time. Changes take effect immediately."},
    {q: "Is there a free trial?", a: "Yes, all new users get 7 days free trial of any plan."},
    {q: "What payment methods do you accept?", a: "We accept credit cards, debit cards, and PayPal."},
    {q: "Do you offer refunds?", a: "We offer 30-day money-back guarantee if you're not satisfied."}
  ];

  return (
    <main>
      <article className="max-w-6xl mx-auto p-4">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Pricing Plans</h1>
          <p className="text-gray-600">Choose a plan that fits your needs. All plans include core TwixTalks features.</p>
        </header>
        
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {name: "Free Plan", price: "$0", period: "/month", badge: "Popular", features: ["100 posts/month", "Basic messaging", "Community access", "Email support"]},
              {name: "Pro Plan", price: "$19.99", period: "/month", badge: "Most Popular", features: ["Unlimited posts", "Priority messaging", "Advanced analytics", "Phone support"]},
              {name: "Business Plan", price: "$49.99", period: "/month", badge: "Enterprise", features: ["Team collaboration", "Custom branding", "API access", "24/7 support"]}
            ].map((plan, i) => (
              <article key={i} className={`relative p-6 rounded-lg border-2 transition ${i === 1 ? 'border-blue-500 bg-blue-50 md:scale-105' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                {plan.badge && <span className="absolute top-0 right-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">{plan.badge}</span>}
                <h3 className="text-2xl font-bold mb-2 mt-4">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f, j) => <li key={j} className="text-gray-700 flex items-center"><span className="text-green-500 mr-2">✓</span> {f}</li>)}
                </ul>
                <button className={`w-full py-2 rounded-lg font-semibold transition ${i === 1 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                  Get Started
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-12 bg-gray-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <article key={i} className="bg-white p-4 rounded-lg border border-gray-200">
                <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} className="w-full text-left font-semibold flex justify-between items-center hover:text-blue-600">
                  {faq.q}
                  <span className={`text-lg transition ${expandedFaq === i ? 'rotate-180' : ''}`}>▼</span>
                </button>
                {expandedFaq === i && <p className="mt-3 text-gray-700">{faq.a}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="text-center">
          <h2 className="text-2xl font-bold mb-4">Need a custom plan?</h2>
          <p className="text-gray-600 mb-4">For enterprise solutions, contact our sales team.</p>
          <a href="/contact" className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-6 py-3 rounded-lg transition">
            Contact Sales
          </a>
        </section>
      </article>
    </main>
  )
}

export default Pricing