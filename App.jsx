import React, { useState } from 'react';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutPage setCurrentPage={setCurrentPage} />;
      case 'showProjects':
        return <ProjectsPage setCurrentPage={setCurrentPage} />;
      case 'showHomeLoans':
        return <HomeLoansPage setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <ContactPage setCurrentPage={setCurrentPage} />;
      case 'sendMailForm':
        return <SendMailFormPage setCurrentPage={setCurrentPage} />;
      case 'fillBankForm':
        return <FillBankFormPage setCurrentPage={setCurrentPage} />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-black p-12 font-sans">
      <div className="container mx-auto px-4">
        {renderPage()}
      </div>
    </div>
  );
}

const HomePage = ({ setCurrentPage }) => {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] text-white">
      <h1 className="text-6xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-pink-600 animate-fadeIn">
        Welcome to Our Digital Hub
      </h1>
      <p className="text-xl mb-12 text-gray-300 animate-fadeInUp">
        Discover a world of possibilities. Your journey starts here.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Card title="About Us" description="Learn more about our mission and values." onClick={() => setCurrentPage('about')} icon="M3 8h4v13H3zm11 0h4v13h-4zM7 8h4v13H7zm-4-7v2h18V1z" />
        <Card title="Our Projects" description="Explore our latest and greatest creations." onClick={() => setCurrentPage('showProjects')} icon="M12 2L2 10.5l10 8.5 10-8.5L12 2zM12 12.5L8 16.5l4 4 4-4-4-4z" />
        <Card title="Home Loans" description="Find the perfect financing for your dream home." onClick={() => setCurrentPage('showHomeLoans')} icon="M5 17.5h2v4H5v-4zm10 0h2v4h-2v-4zM4 17h14v4H4v-4zM12 3L2 11.5l10 8.5 10-8.5L12 3z" />
        <Card title="Contact Us" description="Get in touch with our team." onClick={() => setCurrentPage('contact')} icon="M20 21v-7a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2zM9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM7 21V14h10v7" />
      </div>
    </section>
  );
};

const AboutPage = ({ setCurrentPage }) => {
  return (
    <section className="text-white p-12 rounded-xl shadow-2xl shadow-black/50 bg-slate-800/50 backdrop-blur-lg border border-white/10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-cyan-400 to-blue-500">About Us</h2>
        <button
          onClick={() => setCurrentPage('home')}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ease-out active:scale-95 flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12"></path></svg>
          <span>Back to Home</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <p className="text-xl leading-relaxed mb-6 text-gray-300">
            We are a forward-thinking company dedicated to innovation and excellence. Our journey began with a simple vision: to revolutionize the way people interact with technology. Today, we stand at the forefront of digital solutions, driven by a passion for creating impactful and user-centric experiences.
          </p>
          <p className="text-xl leading-relaxed text-gray-300">
            Our team comprises industry veterans, creative minds, and technical wizards who collaborate to bring groundbreaking ideas to life. We believe in the power of collaboration, continuous learning, and a relentless pursuit of perfection.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center space-y-4">
          <svg className="w-24 h-24 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l9-5-9-5-9 5 9 5zM12 17.5V21l-7-3.5M12 17.5V14M12 14l7-3.5M12 3L1 8.5h10M12 3v3.5M12 6.5L19 3"></path></svg>
          <p className="text-center text-gray-400">Our core values: Innovation, Integrity, Collaboration.</p>
          <button
            onClick={() => setCurrentPage('sendMailForm')}
            className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg shadow-lg transition-all duration-300 ease-out active:scale-95 flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 6h.01M6 12h.01M12 12h.01M18 12h.01M6 18h.01M12 18h.01M18 18h.01M3 3h18v18H3V3z"></path></svg>
            <span>Work With Us</span>
          </button>
        </div>
      </div>
    </section>
  );
};

const ProjectsPage = ({ setCurrentPage }) => {
  const dummyProjects = [
    { id: 1, name: "Quantum Leap Analytics", description: "AI-powered insights for the modern enterprise.", tags: ["AI", "Data", "SaaS"], status: "Completed", progress: 100 },
    { id: 2, name: "Nebula Cloud Platform", description: "Scalable and secure cloud infrastructure.", tags: ["Cloud", "Infrastructure", "DevOps"], status: "In Progress", progress: 75 },
    { id: 3, name: "Starlight UI Kit", description: "A comprehensive design system for rapid prototyping.", tags: ["Design", "Frontend", "UI/UX"], status: "Completed", progress: 100 },
    { id: 4, name: "Cosmic Search Engine", description: "Next-generation semantic search.", tags: ["Search", "AI", "NLP"], status: "Beta", progress: 90 },
    { id: 5, name: "Galactic CRM", description: "Streamlining customer relationships.", tags: ["CRM", "Business", "Sales"], status: "In Progress", progress: 50 },
    { id: 6, name: "Astral Project Management", description: "Effortless team collaboration.", tags: ["Productivity", "Teamwork", "SaaS"], status: "Completed", progress: 100 },
  ];

  const [activeTab, setActiveTab] = useState('all');

  const filteredProjects = dummyProjects.filter(project =>
    activeTab === 'all' ||
    project.tags.includes(activeTab) ||
    (activeTab === 'completed' && project.status === 'Completed') ||
    (activeTab === 'inprogress' && project.status === 'In Progress') ||
    (activeTab === 'beta' && project.status === 'Beta')
  );

  return (
    <section className="text-white p-12 rounded-xl shadow-2xl shadow-black/50 bg-slate-800/50 backdrop-blur-lg border border-white/10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-teal-400 to-green-500">Our Projects</h2>
        <button
          onClick={() => setCurrentPage('home')}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ease-out active:scale-95 flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12"></path></svg>
          <span>Back to Home</span>
        </button>
      </div>

      <div className="mb-8">
        <nav className="flex space-x-4 overflow-x-auto pb-2">
          {['all', 'AI', 'Cloud', 'Design', 'Search', 'CRM', 'completed', 'inprogress', 'beta'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-semibold rounded-lg transition-all duration-300 ease-out
                ${activeTab === tab
                  ? 'bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-lg'
                  : 'bg-slate-700 hover:bg-slate-600 text-gray-300 hover:text-white'
                }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <button
          onClick={() => setCurrentPage('contact')}
          className="px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xl rounded-lg shadow-xl transition-all duration-500 ease-out active:scale-95 flex items-center space-x-3"
        >
          <span>Request a Tour</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 9l3 3m0 0l-3 3m3-3H10a2 2 0 01-2-2V5a2 2 0 012-2h5a2 2 0 012 2v11"></path></svg>
        </button>
      </div>
    </section>
  );
};

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-slate-800/60 p-6 rounded-xl shadow-2xl shadow-black/40 border border-white/10 hover:shadow-3xl hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-br from-pink-400 to-red-500 group-hover:from-pink-500 group-hover:to-red-600 transition-all duration-300">
          {project.name}
        </h3>
        <div className="flex space-x-2">
          {project.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-purple-700/50 text-xs text-purple-300 font-medium rounded-full border border-purple-500/30">{tag}</span>
          ))}
        </div>
      </div>
      <p className="text-gray-300 mb-6 leading-relaxed">
        {project.description}
      </p>
      <div className="text-sm font-medium">
        <span className={`px-3 py-1 rounded-full ${project.status === 'Completed' ? 'bg-green-500/20 text-green-300 border border-green-500/30' : project.status === 'In Progress' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'}`}>
          {project.status}
        </span>
      </div>
      {project.status !== 'Completed' && (
        <div className="mt-4">
          <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-400 mt-1">{project.progress}% Complete</p>
        </div>
      )}
    </div>
  );
};

const HomeLoansPage = ({ setCurrentPage }) => {
  const dummyBanks = [
    { id: 1, name: "Stellar Bank", rate: 3.5, description: "Your partner in achieving homeownership.", features: ["Low Fixed Rates", "Flexible Terms", "Online Application"] },
    { id: 2, name: "Apex Mortgage", rate: 3.7, description: "Making your dream home a reality.", features: ["Fast Approval", "First-Time Buyer Programs", "Refinancing Options"] },
    { id: 3, name: "Horizon Financial", rate: 3.4, description: "Building futures, one home at a time.", features: ["Competitive Rates", "Personalized Service", "Jumbo Loans Available"] },
    { id: 4, name: "Zenith Lending", rate: 3.6, description: "Guiding you to financial freedom.", features: ["Streamlined Process", "Expert Advice", "Construction Loans"] },
  ];

  const [selectedBank, setSelectedBank] = useState(null);

  return (
    <section className="text-white p-12 rounded-xl shadow-2xl shadow-black/50 bg-slate-800/50 backdrop-blur-lg border border-white/10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-yellow-400 to-orange-500">Home Loans</h2>
        <button
          onClick={() => setCurrentPage('home')}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ease-out active:scale-95 flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12"></path></svg>
          <span>Back to Home</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {dummyBanks.map(bank => (
          <BankCard key={bank.id} bank={bank} onClick={() => setSelectedBank(bank)} selected={selectedBank?.id === bank.id} />
        ))}
      </div>

      {selectedBank && (
        <div className="mt-12 text-center animate-fadeInUp">
          <p className="text-xl text-gray-300 mb-4">You've selected <span className="font-bold text-transparent bg-clip-text bg-gradient-to-br from-yellow-400 to-orange-500">{selectedBank.name}</span>.</p>
          <button
            onClick={() => setCurrentPage('fillBankForm')}
            className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg shadow-xl transition-all duration-300 ease-out active:scale-95"
          >
            Fill Form for {selectedBank.name}
          </button>
        </div>
      )}
    </section>
  );
};

const BankCard = ({ bank, onClick, selected }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-slate-800/60 p-6 rounded-xl shadow-xl shadow-black/40 border border-white/10 cursor-pointer transition-all duration-500 ease-out
        ${selected ? 'border-4 border-yellow-400 shadow-2xl scale-105' : 'hover:shadow-2xl hover:-translate-y-2 group'}`}
    >
      <h3 className="text-3xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-br from-yellow-400 to-orange-500 group-hover:from-yellow-500 group-hover:to-orange-600">
        {bank.name}
      </h3>
      <p className="text-lg text-gray-300 mb-4">{bank.description}</p>
      <div className="flex items-baseline space-x-2 mb-4">
        <span className="text-5xl font-extrabold text-white">{bank.rate.toFixed(1)}</span>
        <span className="text-2xl font-bold text-gray-300">%</span>
      </div>
      <ul className="text-sm text-gray-300 space-y-2">
        {bank.features.map((feature, index) => (
          <li key={index} className="flex items-center space-x-2">
            <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const ContactPage = ({ setCurrentPage }) => {
  const dummyTeam = [
    { id: 1, name: "Alice Wonderland", role: "CEO", email: "alice.w@example.com", avatar: "M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM12 13c-2.97 0-5.71-.85-8.02-2.32a2.5 2.5 0 0 1-1.16-2.79 11.41 11.41 0 0 1 18.04 0 2.5 2.5 0 0 1-1.16 2.79C17.71 12.15 14.97 13 12 13z" },
    { id: 2, name: "Bob The Builder", role: "Lead Developer", email: "bob.b@example.com", avatar: "M19 19h-4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2zM7 19H3a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2zM3 11V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM15 11V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z" },
    { id: 3, name: "Charlie Chaplin", role: "UX Designer", email: "charlie.c@example.com", avatar: "M21 16.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0zM8.25 19.5a2.25 2.25 0 0 0 2.25 2.25h-6.75a2.25 2.25 0 0 1-2.25-2.25v-6.75a2.25 2.25 0 0 1 2.25-2.25h6.75a2.25 2.25 0 0 1 2.25 2.25v6.75z" },
  ];

  return (
    <section className="text-white p-12 rounded-xl shadow-2xl shadow-black/50 bg-slate-800/50 backdrop-blur-lg border border-white/10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-pink-400 to-purple-500">Contact Us</h2>
        <button
          onClick={() => setCurrentPage('home')}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ease-out active:scale-95 flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12"></path></svg>
          <span>Back to Home</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <p className="text-xl leading-relaxed text-gray-300 mb-8">
            Have a question, suggestion, or just want to say hello? We'd love to hear from you! Reach out to us through the channels below or send us a message.
          </p>
          <div className="space-y-6">
            <div>
              <h4 className="text-2xl font-semibold mb-3 text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-cyan-400">Email</h4>
              <p className="text-lg text-gray-300">info@yourcompany.com</p>
            </div>
            <div>
              <h4 className="text-2xl font-semibold mb-3 text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-lime-500">Phone</h4>
              <p className="text-lg text-gray-300">+1 (123) 456-7890</p>
            </div>
            <div>
              <h4 className="text-2xl font-semibold mb-3 text-transparent bg-clip-text bg-gradient-to-br from-red-400 to-orange-500">Address</h4>
              <p className="text-lg text-gray-300">123 Innovation Drive, Tech City, CA 90210</p>
            </div>
          </div>
          <div className="mt-10 flex space-x-6">
            <SocialIcon icon="M12 2.695c5.146 0 9.37 4.095 9.37 9.156 0 4.008-3.102 7.275-7.198 7.956v-5.63c0-0.586-0.144-1.16-0.42-1.619C12.53 21.027 10.434 22 8.25 22 4.836 22 2.064 19.588 2.064 16.17 2.064 12.758 4.836 10 8.25 10c3.414 0 6.186 2.758 6.186 6.172 0 1.405-0.483 2.72-1.304 3.785zm0 1.958c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zM10 13.5h4v-4h-4v4z" url="https://twitter.com" />
            <SocialIcon icon="M22 4.16c-.52.23-1.08.38-1.69.44.61-.36 1.07-1.05 1.29-1.82-.57.34-1.19.57-1.85.7.21-.66.65-1.29 1.12-1.68-.74.44-1.57.74-2.45.93-.7-.75-1.69-1.22-2.77-1.22-2.08 0-3.77 1.69-3.77 3.77 0 .33.04.65.11.96-3.51-.18-6.62-1.87-8.71-4.43-.36.61-.57 1.33-.57 2.11 0 1.31.66 2.48 1.67 3.16-.61-.02-1.19-.18-1.68-.46v.05c0 1.84 1.31 3.37 3.04 3.72-.32.09-.66.14-1.01.14-.25 0-.49-.03-.72-.07.49 1.52 1.91 2.63 3.58 2.63-1.31.91-2.97 1.45-4.78 1.45-.31 0-.61-.02-.92-.05.88.57 1.93 1.01 3.05 1.22a9.33 9.33 0 0 1-4.05.49c-4.83 0-8.77-4.13-8.77-9.23v-.14c-.01-.21-.06-.41-.12-.61-.4-.36-.79-.82-1.14-1.33z" url="https://facebook.com" />
            <SocialIcon icon="M12 2.163c3.204 0 5.805 2.601 5.805 5.805 0 1.224-.397 2.316-1.055 3.202l.154-2.244-3.155-1.947-2.164-3.391c0-.002 0-.003 0-.004-.596-.997-1.732-1.631-3.004-1.631-1.81 0-3.304 1.493-3.304 3.304s1.493 3.304 3.304 3.304c.961 0 1.832-.475 2.425-1.214.002.005.005.008.007.013l2.146 3.333-.244 2.987c-.591.986-1.048 2.128-1.048 3.343 0 2.716 2.197 4.913 4.913 4.913s4.913-2.197 4.913-4.913c0-1.399-.55-2.655-1.445-3.629a9.083 9.083 0 0 1 2.226-.381c1.82 0 3.304-1.493 3.304-3.304 0-1.224-.397-2.317-1.055-3.203l-.154 2.244 3.155 1.947 2.164 3.391c0 .002 0 .003 0 .004.596.997 1.732 1.631 3.004 1.631 1.81 0 3.304-1.493 3.304-3.304 0-1.81-1.493-3.304-3.304-3.304-1.055 0-2.004.475-2.716 1.214-.002-.005-.005-.008-.007-.013l-2.146-3.333.244-2.987c.591-.986 1.048-2.128 1.048-3.343 0-1.214-.397-2.317-1.055-3.203zm-1.055-7.805c.596 0 1.088.492 1.088 1.088 0 1.214-1.493 2.197-3.304 2.197-1.81 0-3.304-.983-3.304-2.197 0-1.214 1.493-2.197 3.304-2.197 1.224 0 2.216.492 3.016 1.109v-.001l-.003.001zm-3.155 3.388l-1.864-2.901a3.287 3.287 0 0 1 1.277-.216c1.81 0 3.304.983 3.304 2.197 0 1.214-1.493 2.197-3.304 2.197a3.285 3.285 0 0 1-1.702-.423l-1.015-1.584zm3.425 2.216c-.961 0-1.832.475-2.425 1.214-.622-.738-1.493-1.214-2.425-1.214-1.81 0-3.304.983-3.304 2.197 0 1.214 1.493 2.197 3.304 2.197 1.055 0 2.004-.475 2.716-1.214.002.005.005.008.007.013l1.974-3.066zm-2.506 2.506c-1.81 0-3.304.983-3.304 2.197 0 1.214 1.493 2.197 3.304 2.197a3.287 3.287 0 0 0 1.277-.216l-2.025-3.142zm-1.277 4.515c-.961 0-1.832.475-2.425 1.214a3.29 3.29 0 0 0 4.85 0c-.622-.738-1.493-1.214-2.425-1.214z" url="https://linkedin.com" />
          </div>
        </div>
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input placeholder="Your Name" />
            <Input placeholder="Your Email" />
          </div>
          <Input placeholder="Subject" className="mb-4" />
          <textarea
            rows="6"
            className="w-full px-5 py-4 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 ease-out resize-none shadow-inner"
            placeholder="Your Message"
          ></textarea>
          <button
            onClick={() => setCurrentPage('sendMailForm')}
            className="mt-6 px-10 py-4 bg-gradient-to-br from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white font-bold rounded-lg shadow-xl transition-all duration-500 ease-out active:scale-95 flex items-center space-x-3"
          >
            <span>Send Message</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l7-7 3 3-7 7-3-3zM7 12l7 7 3-3-7-7-3 3zM12 3l7 7 3-3-7-7-3 3z"></path></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

const SendMailFormPage = ({ setCurrentPage }) => {
  return (
    <section className="flex flex-col items-center justify-center text-white p-12 rounded-xl shadow-2xl shadow-black/50 bg-slate-800/50 backdrop-blur-lg border border-white/10 min-h-[70vh]">
      <svg className="w-24 h-24 text-green-500 mb-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      <h2 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-blue-500 animate-fadeIn">Message Sent!</h2>
      <p className="text-2xl text-gray-300 mb-12 animate-fadeInUp delay-100">
        Thank you for reaching out. We'll get back to you shortly.
      </p>
      <button
        onClick={() => setCurrentPage('home')}
        className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg shadow-xl transition-all duration-300 ease-out active:scale-95"
      >
        Go to Homepage
      </button>
    </section>
  );
};

const FillBankFormPage = ({ setCurrentPage }) => {
  return (
    <section className="flex flex-col items-center justify-center text-white p-12 rounded-xl shadow-2xl shadow-black/50 bg-slate-800/50 backdrop-blur-lg border border-white/10 min-h-[70vh]">
      <svg className="w-24 h-24 text-green-500 mb-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      <h2 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-br from-yellow-400 to-orange-500 animate-fadeIn">Form Submitted!</h2>
      <p className="text-2xl text-gray-300 mb-12 animate-fadeInUp delay-100">
        Your loan application has been received. We will review it and contact you soon.
      </p>
      <button
        onClick={() => setCurrentPage('home')}
        className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg shadow-xl transition-all duration-300 ease-out active:scale-95"
      >
        Back to Home Loans
      </button>
    </section>
  );
};

const Card = ({ title, description, onClick, icon }) => {
  return (
    <div
      onClick={onClick}
      className="bg-slate-800/50 p-8 rounded-xl shadow-2xl shadow-black/40 border border-white/10 hover:shadow-3xl hover:-translate-y-2 transition-all duration-500 ease-out group cursor-pointer backdrop-blur-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-pink-500 group-hover:from-purple-500 group-hover:to-pink-600 transition-all duration-300">
          {title}
        </h3>
        <svg className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon}></path>
        </svg>
      </div>
      <p className="text-gray-300 leading-relaxed mb-6">
        {description}
      </p>
      <span className="text-purple-400 font-semibold group-hover:text-purple-300 transition-all duration-300 flex items-center space-x-2">
        <span>Learn More</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7M6 12h16"></path></svg>
      </span>
    </div>
  );
};

const Input = ({ placeholder, className = "" }) => {
  return (
    <input
      type="text"
      className={`w-full px-5 py-4 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 ease-out shadow-inner ${className}`}
      placeholder={placeholder}
    />
  );
};

const SocialIcon = ({ icon, url }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-white transition-all duration-300 ease-out group"
    >
      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d={icon}></path>
      </svg>
    </a>
  );
};

export default App;