import { Award, Users, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import { Helmet } from 'react-helmet-async';

function About() {
  const { content, language } = useLanguage();
  const navigate = useNavigate();

  const pageTitle = language === 'ru' 
    ? 'О нас - VODOPOVERKA - Поверка счетчиков воды в Харькове' 
    : 'Про нас - VODOPOVERKA - Повірка лічильників води у Харкові';
  
  const pageDescription = language === 'ru'
    ? 'Информация о компании VODOPOVERKA. Наш опыт, команда и подход к работе. Профессиональная поверка счетчиков воды в Харькове.'
    : 'Інформація про компанію VODOPOVERKA. Наш досвід, команда та підхід до роботи. Професійна повірка лічильників води у Харкові.';

  const handleContactClick = () => {
    navigate('/contact#callback');
  };

  const updatedTeamMembers = [
    {
      name: 'Галанський Р. П.',
      position: 'Главный метролог',
      description: 'Более 15 лет опыта в сфере метрологии. Сертифицированный специалист по поверке счетчиков воды и тепла.'
    },
    {
      name: 'Салун А.Г.',
      position: 'Руководитель отдела обслуживания',
      description: 'Отвечает за качество обслуживания клиентов и координацию работы мастеров. Всегда готов ответить на ваши вопросы.'
    },
    {
      name: 'Бондарев А.C.',
      position: 'Технический специалист',
      description: 'Эксперт по установке и замене счетчиков. Выполняет работы любой сложности быстро и качественно.'
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={language === 'ru' 
          ? 'о компании водоповерка, поверка счетчиков воды харьков, метрологические услуги, команда специалистов' 
          : 'про компанію водоповірка, повірка лічильників води харків, метрологічні послуги, команда фахівців'} 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      </Helmet>
      
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <Navbar />
      </div>
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4">{content.about.title}</h1>
          <p className="text-lg sm:text-xl text-center text-gray-600 mb-8 sm:mb-16">{content.about.subtitle}</p>
          
          {/* Company Info */}
          <div className="max-w-4xl mx-auto mb-12 sm:mb-20">
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg">
              {content.about.content.map((paragraph, index) => (
                <p key={index} className="text-gray-700 mb-6 text-base sm:text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
                <div className="flex flex-col items-center text-center p-4">
                  <Award className="w-12 h-12 text-blue-600 mb-3" />
                  <h3 className="text-xl font-semibold mb-2">15+ лет опыта</h3>
                  <p className="text-gray-600">Работаем с 2010 года на рынке метрологических услуг</p>
                </div>
                <div className="flex flex-col items-center text-center p-4">
                  <Users className="w-12 h-12 text-blue-600 mb-3" />
                  <h3 className="text-xl font-semibold mb-2">Команда профессионалов</h3>
                  <p className="text-gray-600">Квалифицированные специалисты с сертификатами</p>
                </div>
                <div className="flex flex-col items-center text-center p-4">
                  <Clock className="w-12 h-12 text-blue-600 mb-3" />
                  <h3 className="text-xl font-semibold mb-2">Быстрое обслуживание</h3>
                  <p className="text-gray-600">Выполняем работы в кратчайшие сроки</p>
                </div>
              </div>

              <div className="mt-10 text-center">
                <button
                  onClick={handleContactClick}
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
                >
                  {language === 'ru' ? 'Заказать обратный звонок' : 'Замовити зворотній дзвінок'}
                </button>
              </div>
            </div>
          </div>
          
          {/* Team Section */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4">{content.about.team.title}</h2>
            <p className="text-xl text-center text-gray-600 mb-12">{content.about.team.subtitle}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {updatedTeamMembers.map((member, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-64 bg-gray-200">
                    <img 
                      src={`https://images.unsplash.com/photo-${1500 + index * 100}?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80`} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                    <p className="text-blue-600 mb-4">{member.position}</p>
                    <p className="text-gray-600">{member.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default About;