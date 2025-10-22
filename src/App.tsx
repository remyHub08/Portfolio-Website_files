import  { useState } from 'react'
import { Menu, X, Award, Users, Book, MapPin, Mail, Phone, Calendar, Star } from 'lucide-react'

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Book className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">I.B.B TSS</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600">Home</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600">About</a>
              <a href="#programs" className="text-gray-700 hover:text-blue-600">Programs</a>
              <a href="#achievements" className="text-gray-700 hover:text-blue-600">Achievements</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600">Contact</a>
            </div>
            
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white shadow">
              <a href="#home" className="block px-3 py-2 text-gray-700">Home</a>
              <a href="#about" className="block px-3 py-2 text-gray-700">About</a>
              <a href="#programs" className="block px-3 py-2 text-gray-700">Programs</a>
              <a href="#achievements" className="block px-3 py-2 text-gray-700">Achievements</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16">
        <div className="relative h-screen bg-cover bg-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1654533138847-b210d753eb26?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwxfHxzZWNvbmRhcnklMjBzY2hvb2wlMjBidWlsZGluZyUyMGVkdWNhdGlvbiUyMHN0dWRlbnRzfGVufDB8fHx8MTc2MDg1OTA4Nnww&ixlib=rb-4.1.0&fit=fillmax&h=600&w=1200)'}}>
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="relative flex items-center justify-center h-full text-center text-white">
            <div className="max-w-4xl mx-auto px-4">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">I.B.B TSS Secondary School</h1>
              <p className="text-xl md:text-2xl mb-8">Excellence in Education, Shaping Future Leaders</p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Our School</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              I.B.B TSS Secondary School has been providing quality education for over decades, 
              nurturing young minds and preparing them for a bright future.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <Award className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Excellence</h3>
              <p className="text-gray-600">Committed to academic excellence and holistic development</p>
            </div>
            <div className="text-center p-6">
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Community</h3>
              <p className="text-gray-600">Building strong relationships within our school community</p>
            </div>
            <div className="text-center p-6">
              <Star className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-gray-600">Embracing modern teaching methods and technology</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Programs</h2>
            <p className="text-lg text-gray-600">Comprehensive education programs designed for student success</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">Science & Technology</h3>
              <p className="text-gray-600">Advanced science labs and technology courses preparing students for STEM careers</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">Arts & Literature</h3>
              <p className="text-gray-600">Creative expression through visual arts, music, and comprehensive literature studies</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">Sports & Athletics</h3>
              <p className="text-gray-600">Physical education and competitive sports programs for overall development</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">Languages</h3>
              <p className="text-gray-600">Multilingual education fostering global communication skills</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">Mathematics</h3>
              <p className="text-gray-600">Strong mathematical foundation with advanced problem-solving techniques</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">Social Studies</h3>
              <p className="text-gray-600">Understanding society, history, and civic responsibilities</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-lg text-gray-600">Celebrating our students' and school's accomplishments</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1660351174962-e2a1fbb9af09?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwyfHxzZWNvbmRhcnklMjBzY2hvb2wlMjBidWlsZGluZyUyMGVkdWNhdGlvbiUyMHN0dWRlbnRzfGVufDB8fHx8MTc2MDg1OTA4Nnww&ixlib=rb-4.1.0&fit=fillmax&h=600&w=1200" 
                alt="Students celebrating achievements" 
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
            </div>
            <div className="space-y-6">
              <div className="flex items-start">
                <Award className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold">Academic Excellence</h3>
                  <p className="text-gray-600">Consistently high performance in national examinations</p>
                </div>
              </div>
              <div className="flex items-start">
                <Star className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold">Science Fair Winners</h3>
                  <p className="text-gray-600">Multiple awards in regional and national science competitions</p>
                </div>
              </div>
              <div className="flex items-start">
                <Users className="h-6 w-6 text-blue-600 mt-1 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold">Community Service</h3>
                  <p className="text-gray-600">Active participation in community development programs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Life Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Student Life</h2>
            <p className="text-lg text-gray-600">A vibrant community where students grow and learn together</p>
          </div>
          
          <div className="text-center">
            <img 
              src="https://images.unsplash.com/photo-1664388287491-9291c2e294bb?ixid=M3w3MjUzNDh8MHwxfHNlYXJjaHwzfHxzZWNvbmRhcnklMjBzY2hvb2wlMjBidWlsZGluZyUyMGVkdWNhdGlvbiUyMHN0dWRlbnRzfGVufDB8fHx8MTc2MDg1OTA4Nnww&ixlib=rb-4.1.0&fit=fillmax&h=600&w=1200" 
              alt="Students studying together" 
              className="rounded-lg shadow-lg w-full h-64 object-cover mx-auto max-w-4xl"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Contact Us</h2>
            <p className="text-lg">Get in touch with I.B.B TSS Secondary School</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <MapPin className="h-8 w-8 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Address</h3>
              <p>I.B.B TSS Secondary School<br />Education District<br />City, State</p>
            </div>
            <div>
              <Phone className="h-8 w-8 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Phone</h3>
              <p>+1 (555) 123-4567<br />+1 (555) 987-6543</p>
            </div>
            <div>
              <Mail className="h-8 w-8 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p>info@ibbtss.edu<br />admissions@ibbtss.edu</p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <div className="flex justify-center items-center space-x-2 mb-4">
              <Calendar className="h-5 w-5" />
              <span>School Hours: Monday - Friday, 8:00 AM - 4:00 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Book className="h-6 w-6 mr-2" />
            <span className="text-lg font-semibold">I.B.B TSS Secondary School</span>
          </div>
          <p className="text-gray-400">© 2024 I.B.B TSS Secondary School. Excellence in Education.</p>
        </div>
      </footer>
    </div>
  )
}
 