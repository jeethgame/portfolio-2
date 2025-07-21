import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare, PenTool, Calendar } from 'lucide-react';
import GlassCard from '../components/UI/GlassCard';
import Button3D from '../components/UI/Button3D';
import { portfolioData } from '../mock/portfolioData';

const Testimonials = () => {
  const { testimonials, blogPosts } = portfolioData;
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Testimonials & Blog
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            What people say about working with me and my thoughts on AI, technology, and the future of innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Testimonials Section */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <MessageSquare className="text-cyan-400" size={28} />
              <h2 className="text-2xl font-bold text-white">What People Say</h2>
            </div>

            {/* Testimonials Placeholder */}
            <GlassCard glow className="relative overflow-hidden">
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-400/20 border border-cyan-400/30 flex items-center justify-center">
                  <Quote className="text-cyan-400" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Coming Soon</h3>
                <p className="text-gray-300 mb-6 max-w-md mx-auto">
                  As I continue to work on exciting projects and collaborate with amazing people, 
                  testimonials from clients, colleagues, and mentors will be featured here.
                </p>
                
                {/* Mock testimonial structure */}
                <div className="border border-gray-700/50 rounded-lg p-6 bg-gray-800/30">
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-400" size={20} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote className="text-gray-300 italic mb-4 leading-relaxed">
                    "Prajeeth's dedication to AI and machine learning is truly inspiring. His analytical thinking 
                    and problem-solving skills make him a valuable team member on any project."
                  </blockquote>
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-sm font-bold text-black">
                      FC
                    </div>
                    <div>
                      <p className="text-cyan-400 font-medium">Future Colleague</p>
                      <p className="text-gray-400 text-sm">To be added</p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Add Testimonial CTA */}
            <GlassCard className="mt-6 text-center">
              <h3 className="text-lg font-semibold text-purple-400 mb-3">Have We Worked Together?</h3>
              <p className="text-gray-300 text-sm mb-4">
                If you've worked with me on a project or would like to share your experience, 
                I'd love to feature your testimonial here.
              </p>
              <Button3D size="sm" variant="outline">
                <PenTool size={16} className="mr-2" />
                Submit Testimonial
              </Button3D>
            </GlassCard>
          </div>

          {/* Blog Section */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <PenTool className="text-purple-400" size={28} />
              <h2 className="text-2xl font-bold text-white">My Blog</h2>
            </div>

            <GlassCard glow className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text mb-4">
                  Insights & Experiments from My AI Journey
                </h3>
                <p className="text-gray-300 mb-8">
                  Documenting my learning experiences, project insights, and thoughts on the rapidly evolving world of artificial intelligence.
                </p>
              </div>

              {/* Blog Posts */}
              <div className="space-y-4">
                {blogPosts.map((post) => (
                  <div key={post.id} className="border border-gray-700/50 rounded-lg p-6 bg-gray-800/30 hover:border-purple-400/50 transition-all duration-300">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-lg font-semibold text-white">{post.title}</h4>
                      <div className="px-2 py-1 bg-yellow-500/20 text-yellow-400 border border-yellow-400/30 rounded text-xs">
                        {post.status === 'coming-soon' ? 'Coming Soon' : 'Draft'}
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-gray-400 text-xs">
                        <Calendar size={14} />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                      <Button3D size="sm" variant="outline" disabled>
                        Read More
                      </Button3D>
                    </div>
                  </div>
                ))}

                {/* Upcoming Posts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  {[
                    'My First Year in AI: Lessons Learned',
                    'Building My First Machine Learning Model',
                    'Competitive Programming Journey',
                    'Cloud Computing for Beginners'
                  ].map((title, index) => (
                    <div key={index} className="p-4 rounded-lg bg-gray-800/20 border border-gray-700/30 text-center">
                      <div className="text-3xl mb-2 opacity-50">📝</div>
                      <h5 className="text-sm font-medium text-gray-400 mb-2">{title}</h5>
                      <span className="text-xs text-yellow-400">Planned</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Blog CTA */}
              <div className="text-center pt-6 border-t border-gray-700">
                <p className="text-gray-400 text-sm mb-4">
                  Stay tuned for regular updates about my learning journey, project experiences, and insights into AI/ML development.
                </p>
                <Button3D size="sm">
                  <MessageSquare size={16} className="mr-2" />
                  Subscribe to Updates
                </Button3D>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Future Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <GlassCard hover className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-cyan-400/20 to-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
              <span className="text-2xl">🎤</span>
            </div>
            <h3 className="text-lg font-semibold text-cyan-400 mb-3">Speaking</h3>
            <p className="text-gray-300 text-sm">
              Planning to share knowledge through talks and presentations at tech events.
            </p>
          </GlassCard>
          
          <GlassCard hover className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-400/20 to-purple-400/10 border border-purple-400/30 flex items-center justify-center">
              <span className="text-2xl">🎥</span>
            </div>
            <h3 className="text-lg font-semibold text-purple-400 mb-3">Video Content</h3>
            <p className="text-gray-300 text-sm">
              Creating educational content about AI/ML concepts and programming tutorials.
            </p>
          </GlassCard>
          
          <GlassCard hover className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-400/20 to-green-400/10 border border-green-400/30 flex items-center justify-center">
              <span className="text-2xl">📚</span>
            </div>
            <h3 className="text-lg font-semibold text-green-400 mb-3">Resources</h3>
            <p className="text-gray-300 text-sm">
              Curating helpful resources and guides for fellow AI/ML enthusiasts.
            </p>
          </GlassCard>
        </div>

        {/* Call to Action */}
        <GlassCard className="text-center">
          <h2 className="text-2xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Let's Connect & Collaborate
            </span>
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            I believe in the power of community and knowledge sharing. If you're working on something exciting 
            or want to discuss AI, technology, or potential collaborations, let's connect!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button3D>
              <MessageSquare size={16} className="mr-2" />
              Start a Conversation
            </Button3D>
            <Button3D variant="outline">
              <PenTool size={16} className="mr-2" />
              Guest Post Inquiry
            </Button3D>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Testimonials;