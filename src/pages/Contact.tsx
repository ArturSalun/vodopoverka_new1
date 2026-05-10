import React, { useState, useRef, useEffect } from 'react';
import { Phone, Mail, Clock, MapPin, Instagram, GitBranch as BrandTelegram } from 'lucide-react';
import { init, send } from '@emailjs/browser';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';
import { useSupabase } from '../context/SupabaseContext';
import { Helmet } from 'react-helmet-async';

function Contact() {
  const { content, language } = useLanguage();
  const { supabase } = useSupabase();
  const formRef = useRef<HTMLFormElement>(null);
  const [callbackForm, setCallbackForm] = useState({
    name: '',
    phone: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Initialize EmailJS with the provided public key
    init("iQbJXSREl_Ju6RlUg");
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCallbackForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const sendEmail = async (name: string, phone: string) => {
    try {
      const templateParams = {
        to_email: 'vodopoverka@gmail.com',
        from_name: name,
        phone: phone,
        message: `Новый запрос на обратный звонок от ${name}. Телефон: ${phone}`
      };

      await send(
        'service_ne73d1l',
        'template_ul66qtb',
        templateParams
      );
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);

    try {
      const { error: supabaseError } = await supabase
        .from('service_requests')
        .insert([
          {
            name: callbackForm.name,
            phone: callbackForm.phone,
            address: '-',
            service_type: 'Обратный звонок',
            message: 'Клиент запросил обратный звонок'
          }
        ]);

      if (supabaseError) throw supabaseError;

      // Send email notification
      await sendEmail(callbackForm.name, callbackForm.phone);

      setSubmitted(true);
      setCallbackForm({
        name: '',
        phone: ''
      });
    } catch (error) {
      console.error('Error submitting callback form:', error);
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const pageTitle = language === 'ru' 
    ? 'Контакты - VODOPOVERKA - Поверка счетчиков воды в Харькове' 
    : 'Контакти - VODOPOVERKA - Повірка лічильників води у Харкові';
  
  const pageDescription = language === 'ru'
    ? 'Контактная информация компании VODOPOVERKA. Телефоны, адрес, график работы. Закажите поверку счетчиков воды в Харькове.'
    : 'Контактна інформація компанії VODOPOVERKA. Телефони, адреса, графік роботи. Замовте повірку лічильників води у Харкові.';

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={language === 'ru' 
          ? 'контакты водоповерка, поверка счетчиков воды харьков, адрес водоповерка, телефон поверка счетчиков' 
          : 'контакти водоповірка, повірка лічильників води харків, адреса водоповірка, телефон повірка лічильників'} 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      </Helmet>
      
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <Navbar />
      </div>
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4">{content.contactPage.title}</h1>
          <p className="text-lg sm:text-xl text-center text-gray-600 mb-8 sm:mb-16">{content.contactPage.subtitle}</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            <div className="space-y-6 sm:space-y-8">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-blue-600 flex items-center">
                  <Phone className="w-6 h-6 mr-2" />
                  {content.contactPage.phones}
                </h2>
                <div className="space-y-2 text-lg">
                  <a href="tel:+380971350010" className="block hover:text-blue-600 transition-colors">097-135-00-10</a>
                  <a href="tel:+380991350010" className="block hover:text-blue-600 transition-colors">099-135-00-10</a>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-blue-600 flex items-center">
                  <Mail className="w-6 h-6 mr-2" />
                  {content.contactPage.email}
                </h2>
                <p className="text-lg">vodopoverka@gmail.com</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-blue-600 flex items-center">
                  <MapPin className="w-6 h-6 mr-2" />
                  {content.contactPage.address}
                </h2>
                <p className="text-lg">ул. Нетеченская наб.14, оф.300, г. Харьков</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-blue-600 flex items-center">
                  <Clock className="w-6 h-6 mr-2" />
                  {content.contactPage.workHours}
                </h2>
                <div className="space-y-2 text-lg">
                  <p>Пн-Пт: 9:00 - 18:00</p>
                  <p>Сб: 10:00 - 15:00</p>
                  <p>Вс: Выходной</p>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-blue-600">
                  {content.contactPage.social}
                </h2>
                <div className="space-y-3 text-lg">
                  <p className="flex items-center">
                    <Instagram className="w-5 h-5 mr-2" />
                    <a 
                      href="https://www.instagram.com/vodopoverka?igsh=MTB0dTZkdmc0b2R6bw%3D%3D&utm_source=qr" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-700 transition-colors"
                    >
                      @vodopoverka
                    </a>
                  </p>
                  <p className="flex items-center">
                    <BrandTelegram className="w-5 h-5 mr-2" />
                    <a 
                      href="https://t.me/vodopover" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-700 transition-colors"
                    >
                      @vodopover
                    </a>
                  </p>
                </div>
              </div>
              
              {/* Callback Form */}
              <div id="callback" className="bg-white p-6 rounded-lg shadow-lg scroll-mt-24">
                <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-blue-600">
                  {content.contactPage.callbackTitle}
                </h2>
                <p className="text-gray-600 mb-6">{content.contactPage.callbackSubtitle}</p>
                
                {submitted ? (
                  <div className="p-4 bg-green-100 text-green-700 rounded-lg">
                    {content.contactPage.callbackSuccess}
                  </div>
                ) : error ? (
                  <div className="p-4 bg-red-100 text-red-700 rounded-lg">
                    {content.contactPage.callbackError}
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="callback-name">
                        {content.contact.form.name}
                      </label>
                      <input
                        type="text"
                        id="callback-name"
                        name="name"
                        value={callbackForm.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="callback-phone">
                        {content.contact.form.phone}
                      </label>
                      <input
                        type="tel"
                        id="callback-phone"
                        name="phone"
                        value={callbackForm.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4">
                      {language === 'ru' 
                        ? 'Отправляя сообщение, Вы разрешаете сбор и обработку персональных данных согласно ' 
                        : 'Відправляючи повідомлення, Ви дозволяєте збір та обробку персональних даних згідно '}
                      <a href="/privacy-policy" className="text-blue-600 hover:text-blue-800 underline">
                        {language === 'ru' ? 'Политике конфиденциальности' : 'Політиці конфіденційності'}
                      </a>
                    </p>
                    
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition duration-300 ${
                        submitting ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      {submitting ? content.contactPage.callbackSubmitting : content.contactPage.callbackSubmit}
                    </button>
                  </form>
                )}
              </div>
            </div>
            
            <div className="h-[400px] lg:h-full min-h-[600px] rounded-lg overflow-hidden shadow-lg">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2564.1545247022283!2d36.23099491571655!3d49.99747297941492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4127a0dc6a129675%3A0x7774d795f33c314e!2z0J3QtdGC0LXRh9C10L3RgdC60LDRjyDQvdCw0LEuLCAxNCwg0KXQsNGA0YzQutC-0LIsINCl0LDRgNGM0LrQvtCy0YHQutCw0Y8g0L7QsdC70LDRgdGC0YwsINCj0LrRgNCw0LjQvdCwLCA2MTAwMA!5e0!3m2!1sru!2sus!4v1653395698425!5m2!1sru!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default Contact;