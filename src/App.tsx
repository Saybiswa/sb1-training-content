import { useState } from 'react';
import { ChevronDown, HelpCircle, Monitor, Users, Package, Briefcase, BookOpen, Clock } from 'lucide-react';

interface TrainingModule {
  id: string;
  title: string;
  duration: string;
  icon: React.ReactNode;
  days: {
    title: string;
    content: string;
    videoPlaceholder?: boolean;
  }[];
}

function App() {
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [showAssistance, setShowAssistance] = useState(false);

  const trainingModules: TrainingModule[] = [
    {
      id: 'new-hire',
      title: 'New Hired Training',
      duration: '3 Days',
      icon: <Users className="w-6 h-6" />,
      days: [
        {
          title: 'Day 1 - Introduction to LG CIC',
          content: 'Welcome session, company culture, organizational structure, and workplace orientation.',
          videoPlaceholder: true
        },
        {
          title: 'Day 2 - Process Training',
          content: 'Understanding CIC workflows, standard operating procedures, and quality guidelines.',
          videoPlaceholder: true
        },
        {
          title: 'Day 3 - Assessment & Certification',
          content: 'Knowledge evaluation, practical assessment, and certification process.',
          videoPlaceholder: true
        }
      ]
    },
    {
      id: 'soft-skill',
      title: 'Soft Skill',
      duration: '2 Hours',
      icon: <Users className="w-6 h-6" />,
      days: [
        {
          title: 'Communication Excellence',
          content: 'Effective communication techniques, active listening, and professional etiquette.',
          videoPlaceholder: true
        },
        {
          title: 'Customer Service Skills',
          content: 'Customer engagement, problem-solving approaches, and service excellence.',
          videoPlaceholder: true
        }
      ]
    },
    {
      id: 'product-training',
      title: 'Product Training',
      duration: '1 Day',
      icon: <Package className="w-6 h-6" />,
      days: [
        {
          title: 'LG Product Portfolio',
          content: 'Overview of LG product lines, features, specifications, and competitive advantages.',
          videoPlaceholder: true
        },
        {
          title: 'Technical Knowledge',
          content: 'Product troubleshooting, common issues, and technical support guidelines.',
          videoPlaceholder: true
        },
        {
          title: 'Product Assessment',
          content: 'Knowledge verification and product expertise evaluation.',
          videoPlaceholder: true
        }
      ]
    },
    {
      id: 'ojt',
      title: 'On Job Training (OJT)',
      duration: '3 Days',
      icon: <Briefcase className="w-6 h-6" />,
      days: [
        {
          title: 'Day 1 - Shadowing & Observation',
          content: 'Observe experienced team members, understand real-world scenarios and workflows.',
          videoPlaceholder: true
        },
        {
          title: 'Day 2 - Hands-On Practice',
          content: 'Supervised practical work, handling customer interactions, and applying learned skills.',
          videoPlaceholder: true
        },
        {
          title: 'Day 3 - Independent Work & Evaluation',
          content: 'Work independently with mentor support, performance evaluation, and feedback.',
          videoPlaceholder: true
        }
      ]
    }
  ];

  const toggleModule = (moduleId: string) => {
    setActiveModule(activeModule === moduleId ? null : moduleId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">LG</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">LG CIC</h1>
              <p className="text-sm text-gray-600">Training Portal</p>
            </div>
          </div>
          <button
            onClick={() => setShowAssistance(!showAssistance)}
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="hidden sm:inline">Need Assistance</span>
          </button>
        </div>
      </header>

      {showAssistance && (
        <div className="bg-red-50 border-l-4 border-red-600 p-4 max-w-7xl mx-auto mt-4">
          <div className="flex items-start">
            <HelpCircle className="w-6 h-6 text-red-600 mr-3 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-red-900 mb-2">Need Help?</h3>
              <p className="text-red-800">
                Contact your training coordinator or email: <a href="mailto:training@lg-cic.com" className="underline font-semibold">training@lg-cic.com</a>
              </p>
              <p className="text-red-800 mt-1">Phone: 1-800-LG-TRAINING</p>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-start space-x-4">
            <Monitor className="w-12 h-12 text-red-600 flex-shrink-0" />
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">LG CIC Training Content</h2>
              <p className="text-lg text-gray-700 mb-2">
                <span className="font-semibold">Welcome to LG CIC,</span>
              </p>
              <p className="text-gray-700 mb-4">
                I am your Virtual Trainer. I will help you with all trainings required in CIC.
                If you have any doubts, click on <span className="font-semibold text-red-600">Need Assistance</span> anytime.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="w-6 h-6 text-red-600" />
            <h3 className="text-xl font-bold text-gray-900">Important Points</h3>
          </div>
          <ul className="space-y-3">
            {[
              'Be attentive during training through video content & use headphones for better voice clarity',
              'Select language as per your requirement',
              'Review content sequence day-wise',
              'Keep notepad & pen ready to note queries and important points',
              'Complete assessment after each training'
            ].map((point, index) => (
              <li key={index} className="flex items-start">
                <span className="inline-block w-6 h-6 bg-red-100 text-red-600 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-gray-700">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Training Modules</h3>
          <p className="text-gray-600">Select a module to view detailed content and day-wise breakdown</p>
        </div>

        <div className="space-y-4">
          {trainingModules.map((module) => {
            const isActive = activeModule === module.id;
            return (
              <div
                key={module.id}
                className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 ${
                  isActive ? 'ring-2 ring-red-600' : 'hover:shadow-lg'
                }`}
              >
                <button
                  onClick={() => toggleModule(module.id)}
                  className={`w-full px-6 py-5 flex items-center justify-between transition-colors duration-200 ${
                    isActive ? 'bg-red-600 text-white' : 'bg-white text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${isActive ? 'bg-red-700' : 'bg-red-100'}`}>
                      <div className={isActive ? 'text-white' : 'text-red-600'}>
                        {module.icon}
                      </div>
                    </div>
                    <div className="text-left">
                      <h4 className="text-xl font-bold">{module.title}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{module.duration}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 transition-transform duration-300 ${
                      isActive ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isActive ? 'max-h-[2000px]' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 bg-gray-50 space-y-4">
                    {module.days.map((day, index) => (
                      <div
                        key={index}
                        className="bg-white rounded-lg p-5 border border-gray-200 hover:border-red-300 transition-colors duration-200"
                      >
                        <h5 className="font-bold text-gray-900 mb-2 flex items-center">
                          <span className="inline-block w-7 h-7 bg-red-600 text-white rounded-full flex items-center justify-center text-sm mr-3">
                            {index + 1}
                          </span>
                          {day.title}
                        </h5>
                        <p className="text-gray-700 ml-10 mb-3">{day.content}</p>
                        {day.videoPlaceholder && (
                          <div className="ml-10 bg-gray-200 rounded-lg p-8 flex items-center justify-center">
                            <div className="text-center">
                              <Monitor className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                              <p className="text-gray-600 font-medium">Video Training Content</p>
                              <p className="text-sm text-gray-500">Available in live training portal</p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <p className="text-gray-700">
            <span className="font-semibold text-red-900">Remember:</span> Complete each training module in sequence and pass the assessment before moving to the next module.
          </p>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600">
            © 2024 LG Customer Information Center. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
