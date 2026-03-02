import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, Shield, Sparkles, MapPin, Github, Twitter, Linkedin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { useApp } from '../context/AppContext';
import { Navbar } from '../components/Navbar';

export const Landing: React.FC = () => {
  const { stats } = useApp();

  const features = [
    {
      icon: Sparkles,
      title: 'AI Priority Detection',
      description: 'Machine learning algorithms automatically prioritize emergency requests based on urgency, location, and impact.',
    },
    {
      icon: Shield,
      title: 'Trust Score System',
      description: 'Community-driven trust scores prevent fraud and ensure help goes to those who truly need it.',
    },
    {
      icon: MapPin,
      title: 'City-Based Dashboard',
      description: 'Location-aware matching connects local volunteers with nearby requests for faster response times.',
    },
  ];

  const stats_data = [
    { label: 'Active Requests', value: stats.activeRequests },
    { label: 'Volunteers Online', value: stats.volunteersOnline },
    { label: 'Cities Covered', value: stats.citiesCovered },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center text-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1920&q=80')",
        }}
      ><div className="absolute inset-0 bg-black/30"></div>


        {/* Content */}
        <div className="relative z-10 px-6 text-center max-w-3xl mx-auto">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-6"
          >
            Community Help
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              When You Need It Most
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-200 mb-8 max-w-xl mx-auto"
          >
            SmartCommunity connects people who need help with nearby volunteers.
            From blood donation to food support, the community responds together.
          </motion.p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-10 justify-center mb-16">

            <Link to="/auth">
              <Button className="px-120 py-3 text-sm bg-black/40 text-white border border-white/30 hover:bg-blue-600 hover:border-blue-300">
                Request Help
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>

            <Link to="/auth">
              <Button
                className="px-6 py-3 text-sm bg-black/40 text-white border border-white/30 hover:bg-blue-600 hover:border-blue-300"
              >
                Become Volunteer

              </Button>
            </Link>

          </div>

          {/* Stats */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-8 mt-20"
          >

            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-5 py-6 text-center text-white shadow-xl w-44 hover:scale-105 transition-all duration-300">
              <p className="text-3xl font-bold">1200+</p>
              <p className="text-xs opacity-90 mt-1">Requests Completed</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-5 py-6 text-center text-white shadow-xl w-44 hover:scale-105 transition-all duration-300">
              <p className="text-3xl font-bold">350+</p>
              <p className="text-xs opacity-90 mt-1">Volunteers</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-5 py-6 text-center text-white shadow-xl w-44 hover:scale-105 transition-all duration-300">
              <p className="text-3xl font-bold">18+</p>
              <p className="text-xs opacity-90 mt-1">Cities</p>
            </div>

          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              How It Works
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Simple, transparent, and effective emergency response in three steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create Request', desc: 'Post your emergency need with details and location.' },
              { step: '02', title: 'AI Prioritization', desc: 'Our AI analyzes urgency and matches with nearby volunteers.' },
              { step: '03', title: 'Get Help', desc: 'Trusted volunteers respond and provide assistance.' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-5xl font-bold text-gray-100 dark:text-gray-800 mb-3 select-none">
                  {item.step}
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-6 -right-4">
                    <ArrowRight className="w-5 h-5 text-gray-300 dark:text-gray-700" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center bg-blue-600 rounded-2xl p-10 shadow-sm"
        >
          <h2 className="text-2xl font-bold text-white mb-3">
            Ready to Make a Difference?
          </h2>
          <p className="text-sm text-blue-100 mb-6 max-w-md mx-auto">
            Join thousands of volunteers and requesters building stronger, more resilient communities.
          </p>
          <Link to="/auth">
            <Button size="default" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-6">
              Get Started Today
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">SC</span>
                </div>
                <span className="font-semibold text-gray-900 dark:text-white text-sm">
                  SmartCommunity
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs leading-relaxed">
                Connecting communities through AI-powered emergency response and trusted volunteer networks.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider">Product</h4>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider">Company</h4>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-gray-200 dark:border-gray-800">
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-3 md:mb-0">
              © 2026 SmartCommunity. All rights reserved.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
