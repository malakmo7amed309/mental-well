
import Link from "next/link"


export default function AboutPage() { 
  return (
    <div className="bg-gray-50 min-h-screen">

      {/*  Hero Section */}
      <section className="text-center py-20 px-6 bg-white">
        <h1 className="text-5xl font-bold text-[rgba(81,141,112,1)] mb-4">
          MentalWell
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          We are dedicated to helping people understand and improve their mental well-being
          through accessible assessments and AI-powered insights.
        </p>
      

      <Link href="/assessment">
        <button className="mt-6 bg-[rgba(81,141,112,1)] text-white px-6 py-3 rounded-full hover:opacity-90 transition">
          Start Assessment
        </button>
        </Link>
      </section>

      {/*  Mission */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Our Mission</h2>

        <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
          <p className="text-gray-600">
            Our goal is to make mental health support more accessible by providing easy-to-use
            assessment tools, personalized insights, and educational resources.
          </p>
        </div>
      </section>




      <section className="py-16 px-6 bg-white">
  <div className="max-w-4xl mx-auto text-center">

    <h2 className="text-3xl font-bold mb-6">
      Our Vision
    </h2>

    <p className="text-gray-600 text-lg leading-8">
      We envision a future where mental health support is accessible,
      stigma-free, and available to everyone. Through technology and
      innovation, we strive to empower individuals to take control of
      their emotional well-being.
    </p>

  </div>
</section>





      {/* What We Offer */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">What We Offer</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">Mental Health Assessment</h3>
            <p className="text-gray-600">
              Take scientifically inspired assessments to better understand your emotional well-being.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">AI Insights</h3>
            <p className="text-gray-600">
              Receive personalized feedback and recommendations based on your responses.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">Progress Tracking</h3>
            <p className="text-gray-600">
              Monitor your mental wellness journey over time.
            </p>
          </div>

        </div>
      </section>





      <section className="py-16 px-6 bg-white">
  <h2 className="text-3xl font-bold text-center mb-12">
    How It Works
  </h2>

  <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

    <div className="text-center p-6">
      <div className="w-16 h-16 mx-auto rounded-full bg-[#518d70] text-white flex items-center justify-center text-2xl font-bold mb-4">
        1
      </div>

      <h3 className="font-semibold text-xl mb-2">
        Take an Assessment
      </h3>

      <p className="text-gray-600">
        Answer a series of simple questions designed to evaluate your mental well-being.
      </p>
    </div>

    <div className="text-center p-6">
      <div className="w-16 h-16 mx-auto rounded-full bg-[#518d70] text-white flex items-center justify-center text-2xl font-bold mb-4">
        2
      </div>

      <h3 className="font-semibold text-xl mb-2">
        Get AI Insights
      </h3>

      <p className="text-gray-600">
        Receive personalized analysis and recommendations based on your responses.
      </p>
    </div>

    <div className="text-center p-6">
      <div className="w-16 h-16 mx-auto rounded-full bg-[#518d70] text-white flex items-center justify-center text-2xl font-bold mb-4">
        3
      </div>

      <h3 className="font-semibold text-xl mb-2">
        Track Your Progress
      </h3>

      <p className="text-gray-600">
        Monitor changes in your mental wellness journey over time.
      </p>
    </div>

  </div>
</section>





      {/*  Why Choose Us */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose Us</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-5xl mx-auto">

          <div className="bg-[rgba(81,141,112,0.1)] p-4 rounded-xl">
             Easy to Use
          </div>

          <div className="bg-[rgba(81,141,112,0.1)] p-4 rounded-xl">
             Secure & Private
          </div>

          <div className="bg-[rgba(81,141,112,0.1)] p-4 rounded-xl">
             AI-Powered Analysis
          </div>

          <div className="bg-[rgba(81,141,112,0.1)] p-4 rounded-xl">
             Personalized Recommendations
          </div>

        </div>
      </section>




      {/*  Statistics */}
      <section className="py-16 px-6 text-center">
        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">

          <div>
            <h3 className="text-3xl font-bold text-[rgba(81,141,112,1)]">
              5000+
            </h3>
            <p className="text-gray-600">Assessments Completed</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-[rgba(81,141,112,1)]">
              95%
            </h3>
            <p className="text-gray-600">User Satisfaction</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-[rgba(81,141,112,1)]">
              24/7
            </h3>
            <p className="text-gray-600">Accessible Support</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-[rgba(81,141,112,1)]">
              100%
            </h3>
            <p className="text-gray-600">Private & Secure</p>
          </div>

        </div>
      </section>



      <section className="py-16 px-6">
  <h2 className="text-3xl font-bold text-center mb-10">
    User Feedback
  </h2>

  <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-600 Encode Sans">
        "The assessment helped me better understand my stress levels."
      </p>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-600 Encode Sans">
        "Simple, easy to use, and the AI insights were very helpful."
      </p>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-600 Encode Sans">
        "A great first step toward understanding mental wellness."
      </p>
    </div>

  </div>
</section>




  </div>
  )
}
 