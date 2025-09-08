import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, CheckCircle, ArrowRight } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      
      {/* Hero Section */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Start Earning as an <span className="text-orange-500">AI-Powered</span> Freelancer
            </h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We will teach you how to build AI systems that handle business tasks like writing, content creation, and
              automation without any experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button className="bg-blue-600 hover:bg-blue-700 px-8 py-3">Get Your Freelancing Plan</Button>
              <p className="text-sm text-gray-500 self-center">
                More than 1000 users are participating in our freelancing journey
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gray-100 rounded-2xl p-8 relative">
              <Image
                src="/hero-professionals-laptops.png"
                alt="Two professionals working with laptops"
                width={500}
                height={400}
                className="rounded-lg"
              />
              <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg flex items-center space-x-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="font-semibold">80k Users</span>
              </div>
              <div className="absolute bottom-4 right-4 bg-white rounded-lg p-3 shadow-lg flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="font-semibold">4.5 Trustpilot</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Money Back Guarantee */}
      <section className="px-6 py-8 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-600 mb-4">
            Earn or{" "}
            <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-medium">Get Your Money Back</span>
          </p>
          <p className="text-gray-500 text-sm">
            We have a trial plan you can try for 7 days. If you're not happy with our business writing, copy, automate
            workflows, and create content. If you do not land a client and earn within 3 months - we will give you your
            money back.
          </p>
        </div>
      </section>

      {/* But What You Get Section */}
      <section className="bg-blue-600 px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">But What You Get</h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/woman-laptop-outdoor-professional.png"
                alt="Professional woman working on laptop"
                width={400}
                height={500}
                className="rounded-2xl"
              />
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">12 lessons complete, you're on a good pace!</h3>
                      <p className="text-gray-600">A Personalized Learning Plan</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Learn at your own pace focusing on what matters most to your success.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className="grid grid-cols-3 gap-2 w-24">
                      <div className="w-6 h-6 bg-purple-500 rounded"></div>
                      <div className="w-6 h-6 bg-blue-500 rounded"></div>
                      <div className="w-6 h-6 bg-green-500 rounded"></div>
                      <div className="w-6 h-6 bg-yellow-500 rounded"></div>
                      <div className="w-6 h-6 bg-pink-500 rounded"></div>
                      <div className="w-6 h-6 bg-red-500 rounded"></div>
                      <div className="w-6 h-6 bg-orange-500 rounded"></div>
                      <div className="w-6 h-6 bg-indigo-500 rounded"></div>
                      <div className="w-6 h-6 bg-teal-500 rounded"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Access to AI Assistants</h3>
                      <p className="text-sm text-gray-500">
                        Get access to our AI assistants that can help you with writing, research, and automation tasks.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className="flex space-x-2">
                      <div className="w-8 h-8 bg-pink-500 rounded-full"></div>
                      <div className="w-8 h-8 bg-green-500 rounded-full"></div>
                      <div className="w-8 h-8 bg-purple-500 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Step by Step Guides and Templates</h3>
                      <p className="text-sm text-gray-500">
                        Get step-by-step guides and templates to help you get started with freelancing, networking, and
                        client acquisition.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Our Courses Section */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Our Courses</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <Badge className="bg-blue-100 text-blue-800 mb-4">NEW</Badge>
                    <h3 className="text-xl font-bold mb-2">Freelance Copywriter</h3>
                    <p className="text-sm text-gray-600">5 modules • 43 lessons • 16 learning hours</p>
                  </div>
                  <Image src="/copywriting-course-icon.png" alt="Copywriting" width={80} height={80} />
                </div>
                <p className="text-gray-600 text-sm">
                  Master persuasive writing and earn from attention-grabbing headlines to landing pages, ads copy, and
                  email sequences. Learn the psychology of buying, content copy frameworks, and how to position yourself
                  as a premium copywriter.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <Badge className="bg-blue-100 text-blue-800 mb-4">NEW</Badge>
                    <h3 className="text-xl font-bold mb-2">Media Buyer/Facebook Ads Manager</h3>
                    <p className="text-sm text-gray-600">6 modules • 48 lessons • 18 learning hours</p>
                  </div>
                  <Image src="/facebook-ads-course-icon.png" alt="Facebook Ads" width={80} height={80} />
                </div>
                <p className="text-gray-600 text-sm">
                  Learn to create and manage profitable Facebook ad campaigns that convert. This track is ideal for
                  those who want to freelance with e-commerce brands, coaches, or digital products.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <Badge className="bg-blue-100 text-blue-800 mb-4">NEW</Badge>
                    <h3 className="text-xl font-bold mb-2">Social Media Manager</h3>
                    <p className="text-sm text-gray-600">5 modules • 48 lessons • 12 learning hours</p>
                  </div>
                  <Image src="/social-media-course-icon.png" alt="Social Media" width={80} height={80} />
                </div>
                <p className="text-gray-600 text-sm">
                  Learn how to grow and manage social media accounts like a pro. From content creation to scheduling,
                  analytics, and monetization you will master Instagram, TikTok, and other platforms.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <Badge className="bg-blue-100 text-blue-800 mb-4">NEW</Badge>
                    <h3 className="text-xl font-bold mb-2">AI Powered Problem Solver</h3>
                    <p className="text-sm text-gray-600">7 modules • 52 lessons • 20 learning hours</p>
                  </div>
                  <Image src="/ai-automation-course-icon.png" alt="AI Problem Solver" width={80} height={80} />
                </div>
                <p className="text-gray-600 text-sm">
                  As an AI freelancer, you will leverage powerful tools like ChatGPT, Midjourney, and Make.com to
                  deliver high-value services like content generation to automation and digital productivity.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Not Sure? Take a Quiz Section */}
      <section className="bg-blue-600 px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center space-x-8 mb-8">
            <div className="w-16 h-16 rounded-full overflow-hidden">
              <Image src="/professional-headshot-1.png" alt="Person 1" width={64} height={64} />
            </div>
            <div className="w-16 h-16 rounded-full overflow-hidden">
              <Image src="/professional-headshot-2.png" alt="Person 2" width={64} height={64} />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-white mb-8">Not Sure? Take a Quiz!</h2>
          <p className="text-blue-100 mb-8">Take our quiz to find the perfect freelancing path for you</p>
          <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">Get Your Freelancing Plan Now</Button>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>

          <div className="space-y-16">
            <div className="flex items-center space-x-8">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-xl font-semibold">Take a</span>
                  <Badge className="bg-black text-white px-4 py-2">quiz</Badge>
                </div>
                <p className="text-gray-600">
                  We will create a learning path based on your time, interests, and skill level. Find out where to start
                  and how to reach your first income faster.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-8">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-xl font-semibold">Get access to</span>
                  <Badge className="bg-black text-white px-4 py-2">courses</Badge>
                </div>
                <p className="text-gray-600">
                  Lessons on freelancing, AI automation, bot building and content creation. Everything to keep up
                  step-by-step follow the plan and apply it.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-8">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-xl font-semibold">Use</span>
                  <Badge className="bg-black text-white px-4 py-2">20+ AI Assistants</Badge>
                </div>
                <p className="text-gray-600">
                  Ready-made tools will help with tasks like writing, presentations, idea generation, and creative work
                  based on your learning.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-8">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-xl font-semibold">Get support and</span>
                  <Badge className="bg-black text-white px-4 py-2">keep going</Badge>
                  <span className="text-xl font-semibold">templates</span>
                </div>
                <p className="text-gray-600">
                  Access our community, get feedback on your work, and use our templates to speed up your progress and
                  start earning faster.
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-8">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                5
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="text-xl font-semibold">Start offering</span>
                  <Badge className="bg-black text-white px-4 py-2">services</Badge>
                </div>
                <p className="text-gray-600">
                  Start offering freelancing services to clients and earn your first income. We provide templates and
                  guidance to help you get started.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* It's a fit for you Section */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">It's a fit for you</h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              "/diverse-professionals-grid-1.png",
              "/diverse-professionals-grid-2.png",
              "/diverse-professionals-grid-3.png",
              "/diverse-professionals-grid-4.png",
              "/diverse-professionals-grid-5.png",
            ].map((src, i) => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden">
                <Image
                  src={src || "/placeholder.svg"}
                  alt={`Professional ${i + 1}`}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Quiz CTA */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/laptop-work-modern-office.png"
                alt="Person working on laptop"
                width={500}
                height={400}
                className="rounded-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Take our FREE quiz to go to the next level in freelancing journey
              </h2>
              <Button className="bg-blue-600 hover:bg-blue-700 px-8 py-3">Get Started</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Social Proof</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Freelance Copywriter",
                rating: 5,
                text: "This course completely transformed my freelancing career. I went from struggling to find clients to having a waiting list!",
              },
              {
                name: "Mike Chen",
                role: "Social Media Manager",
                rating: 5,
                text: "The AI tools and templates saved me hours of work. I can now handle 3x more clients with better results.",
              },
              {
                name: "Emma Davis",
                role: "Facebook Ads Specialist",
                rating: 5,
                text: "The step-by-step approach made everything so clear. I landed my first $2k client within 2 months!",
              },
              {
                name: "Alex Rodriguez",
                role: "Content Creator",
                rating: 5,
                text: "Amazing community and support. The instructors really care about your success and are always available to help.",
              },
              {
                name: "Lisa Wang",
                role: "AI Automation Specialist",
                rating: 5,
                text: "I never thought I could work with AI tools, but this course made it so accessible. Now I'm earning 6 figures!",
              },
              {
                name: "David Thompson",
                role: "Digital Marketer",
                rating: 5,
                text: "The practical approach and real-world examples made all the difference. Highly recommend to anyone starting out.",
              },
            ].map((testimonial, i) => (
              <Card key={i} className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-center space-x-2 mb-4">
                    {[...Array(testimonial.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 text-sm">"{testimonial.text}"</p>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-gray-500 text-xs">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {[
              "What experience do I need?",
              "How long does it take to complete?",
              "Do you offer support?",
              "What if I don't like the course?",
            ].map((question, i) => (
              <Card key={i} className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{question}</h3>
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Still have questions?</p>
            <Button variant="outline">Contact</Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gray-900 px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/success-celebration-laptop.png"
                alt="Success celebration"
                width={500}
                height={400}
                className="rounded-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Take our FREE quiz to go to the next level in freelancing journey
              </h2>
              <Button className="bg-blue-600 hover:bg-blue-700 px-8 py-3">Get Started</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">J</span>
                </div>
                <span className="font-semibold text-lg">jobescape</span>
              </div>
              <p className="text-gray-400 text-sm">Empowering freelancers with AI-powered tools and education.</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Courses</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Copywriting</li>
                <li>Social Media</li>
                <li>Facebook Ads</li>
                <li>AI Automation</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>About</li>
                <li>Contact</li>
                <li>Privacy</li>
                <li>Terms</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Help Center</li>
                <li>Community</li>
                <li>Reviews</li>
                <li>FAQ</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 Jobescape. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}