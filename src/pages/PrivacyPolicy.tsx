import { useLanguage } from '../context/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet-async';

function PrivacyPolicy() {
  const { content } = useLanguage();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Helmet>
        <title>{content.privacy.title} - VODOPOVERKA</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <Navbar />
      </div>

      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 sm:py-12">
        <h1 className="text-3xl font-bold mb-8">{content.privacy.title}</h1>

        <div className="prose max-w-none">
          <p className="mb-4">{content.privacy.content.intro}</p>

          {content.privacy.content.sections.map((section, index) => (
            <div key={index} className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{section.title}</h2>
              {section.content.map((paragraph, pIndex) => (
                <p key={pIndex} className="mb-4">{paragraph}</p>
              ))}
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default PrivacyPolicy;