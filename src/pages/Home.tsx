import React, { useState, useEffect } from 'react';
import { Wrench, Droplets, ShowerHead, Pipette as PipeValve, CheckCircle, Award, Calendar, Timer, AlertCircle, Star, Quote } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useSupabase } from '../context/SupabaseContext';
import { useLanguage } from '../context/LanguageContext';
import { Helmet } from 'react-helmet-async';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { format } from 'date-fns';
import { ru, uk } from 'date-fns/locale';

function Home() {
  const { supabase } = useSupabase();
  const { content, language } = useLanguage();
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    address: '',
    service: content.contact.serviceOptions[0],
    message: '',
    appointmentDate: null as Date | null,
    appointmentTime: null as Date | null
  });
  const [formErrors, setFormErrors] = useState({
    name: '',
    phone: '',
    address: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [timeCount, setTimeCount] = useState(9);
  const [speedCount, setSpeedCount] = useState(0);
  const [counter, setCounter] = useState(1);

  useEffect(() => {
    const duration = 5000;
    const steps = 60;
    const increment = Math.ceil(14000 / (duration / (1000 / steps)));
    const interval = setInterval(() => {
      setCounter(prev => {
        if (prev >= 14000) {
          clearInterval(interval);
          return 14000;
        }
        return Math.min(prev + increment, 14000);
      });
    }, 1000 / steps);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeCount(prev => {
        if (prev < 18) return prev + 1;
        return 9;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpeedCount(prev => {
        if (prev < 20) return prev + 1;
        return 0;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const validatePhone = (phone: string) => {
    const digits = phone.replace(/\D/g, '');
    const phoneRegex = /^(?:\+?38)?0\d{9}$/;
    
    if (!phoneRegex.test(digits)) {
      return language === 'ru'
        ? 'Введите корректный номер телефона (например: +380971234567)'
        : 'Введіть коректний номер телефону (наприклад: +380971234567)';
    }
    return '';
  };

  const validateName = (name: string) => {
    if (name.length < 2) {
      return language === 'ru'
        ? 'Имя должно содержать минимум 2 символа'
        : "Ім'я повинно містити мінімум 2 символи";
    }
    if (!/^[а-яА-ЯёЁіІїЇєЄґҐa-zA-Z\s'-]+$/.test(name)) {
      return language === 'ru'
        ? 'Имя может содержать только буквы, дефис и апостроф'
        : "Ім'я може містити лише літери, дефіс та апостроф";
    }
    return '';
  };

  const validateAddress = (address: string) => {
    if (address.length < 5) {
      return language === 'ru'
        ? 'Адрес должен содержать минимум 5 символов'
        : 'Адреса повинна містити мінімум 5 символів';
    }
    return '';
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setOrderForm(prev => ({
      ...prev,
      [name]: value
    }));

    setFormErrors(prev => ({
      ...prev,
      [name]: ''
    }));

    if (name === 'phone') {
      const phoneError = validatePhone(value);
      setFormErrors(prev => ({
        ...prev,
        phone: phoneError
      }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let error = '';

    switch (name) {
      case 'phone':
        error = validatePhone(value);
        break;
      case 'name':
        error = validateName(value);
        break;
      case 'address':
        error = validateAddress(value);
        break;
    }

    setFormErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handleDateChange = (date: Date | null) => {
    setOrderForm(prev => ({
      ...prev,
      appointmentDate: date
    }));
  };

  const handleTimeChange = (time: Date | null) => {
    setOrderForm(prev => ({
      ...prev,
      appointmentTime: time
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nameError = validateName(orderForm.name);
    const phoneError = validatePhone(orderForm.phone);
    const addressError = validateAddress(orderForm.address);

    setFormErrors({
      name: nameError,
      phone: phoneError,
      address: addressError
    });

    if (nameError || phoneError || addressError) {
      return;
    }

    setSubmitting(true);

    try {
      const formattedPhone = orderForm.phone.replace(/\D/g, '');

      const formattedDate = orderForm.appointmentDate ? 
        format(orderForm.appointmentDate, 'yyyy-MM-dd') : null;
      const formattedTime = orderForm.appointmentTime ? 
        format(orderForm.appointmentTime, 'HH:mm:ss') : null;

      const { error } = await supabase
        .from('service_requests')
        .insert([
          {
            name: orderForm.name,
            phone: formattedPhone,
            address: orderForm.address,
            service_type: orderForm.service,
            message: orderForm.message || null,
            appointment_date: formattedDate,
            appointment_time: formattedTime,
            status: 'new'
          }
        ]);

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      alert(content.contact.form.success);
      setOrderForm({
        name: '',
        phone: '',
        address: '',
        service: content.contact.serviceOptions[0],
        message: '',
        appointmentDate: null,
        appointmentTime: null
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      alert(content.contact.form.error);
    } finally {
      setSubmitting(false);
    }
  };

  const pageTitle = language === 'ru' 
    ? 'VODOPOVERKA - Поверка счетчиков воды в Харькове' 
    : 'VODOPOVERKA - Повірка лічильників води у Харкові';
  
  const pageDescription = language === 'ru'
    ? 'Профессиональная поверка счетчиков воды без снятия в Харькове. Официальная поверка с выдачей документов.'
    : 'Професійна повірка лічильників води без зняття у Харкові. Офіційна повірка з видачею документів.';

  const advantages = [
    {
      icon: <CheckCircle className="w-12 h-12 text-blue-500" />,
      title: content.advantages.items[0].title,
      description: "Всі роботи виконуються відповідно до законодавства",
      stat: `${counter}+`,
      statLabel: language === 'ru' ? 'выполненных поверок' : 'виконаних повірок'
    },
    {
      icon: <Award className="w-12 h-12 text-blue-500" />,
      title: content.advantages.items[1].title,
      description: content.advantages.items[1].description,
      stat: '99.2%',
      statLabel: language === 'ru' ? 'успешных заявок' : 'успішних заявок'
    },
    {
      icon: <Calendar className="w-12 h-12 text-blue-500" />,
      title: content.advantages.items[2].title,
      description: content.advantages.items[2].description,
      animation: (
        <div className="text-3xl font-bold text-blue-600 mt-4">
          {timeCount}:00
        </div>
      )
    },
    {
      icon: <Timer className="w-12 h-12 text-blue-500" />,
      title: content.advantages.items[3].title,
      description: content.advantages.items[3].description,
      animation: (
        <div className="text-3xl font-bold text-blue-600 mt-4">
          {speedCount} мин
        </div>
      )
    }
  ];

  const serviceIcons = [
    <Droplets className="w-12 h-12 text-blue-500" />,
    <PipeValve className="w-12 h-12 text-blue-500" />,
    <ShowerHead className="w-12 h-12 text-blue-500" />,
    <Wrench className="w-12 h-12 text-blue-500" />
  ];

  const services = content.services.items.map((item, index) => ({
    icon: serviceIcons[index],
    title: item.title,
    description: item.description,
    price: item.price
  }));

  const reviews = [
    {
      name: "Ганна Коваленко",
      rating: 5,
      date: "2 тижні тому",
      text: "Чудовий сервіс! Майстер прийшов вчасно, все зробив швидко та професійно. Дуже задоволена якістю роботи.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    },
    {
      name: "Михайло Петренко",
      rating: 5,
      date: "1 місяць тому",
      text: "Швидко, якісно, недорого. Рекомендую всім, хто шукає надійну компанію для повірки лічильників.",
      image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    },
    {
      name: "Олена Сидоренко",
      rating: 5,
      date: "2 місяці тому",
      text: "Дякую за оперативність та професіоналізм. Всі документи отримала відразу після повірки.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    },
    {
      name: "Вадим Бондаренко",
      rating: 5,
      date: "3 тижні тому",
      text: "Професійні хлопці! Замовляв повірку двох лічильників у п'ятницю, а в понеділок уже все було готово. Ціни справедливі, рекомендую!",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={language === 'ru' 
          ? 'поверка счетчиков воды, поверка счетчиков воды без снятия, поверка счетчиков воды Харьков, метрология, водомеры' 
          : 'повірка лічильників води, повірка лічильників води без зняття, повірка лічильників води Харків, метрологія, водоміри'} 
        />
      </Helmet>
      
      <div className="relative bg-gradient-to-r from-blue-700 via-blue-600 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-800/90 via-blue-700/85 to-blue-900/95"></div>
        </div>
        
        <Navbar />
        
        <div className="relative container mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 items-center">
            <div className="text-center lg:text-center">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 leading-tight">
                {language === 'ru' 
                  ? 'Профессиональная поверка счетчиков воды без снятия' 
                  : 'Професійна повірка лічильників води без зняття'}
              </h1>
              <p className="text-lg sm:text-xl mb-6 sm:mb-8 opacity-90 leading-relaxed">
                {content.hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-center">
                <a href="#contact" className="bg-white text-blue-600 px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition duration-300">
                  {content.hero.orderButton}
                </a>
                <a href="#prices" className="border-2 border-white text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition duration-300">
                  {content.hero.pricesButton}
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">{content.advantages.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 text-center">
                <div className="mb-4 flex justify-center">{advantage.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{advantage.title}</h3>
                <p className="text-gray-600 mb-4">{advantage.description}</p>
                {advantage.stat && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-2xl font-bold text-blue-600">{advantage.stat}</div>
                    <div className="text-sm text-gray-500">{advantage.statLabel}</div>
                  </div>
                )}
                {advantage.animation && advantage.animation}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-10">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">{content.services.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <p className="text-blue-600 font-semibold">{service.price}</p>
              </div>
            ))}
          </div>

          <div className="max-w-5xl mx-auto mt-12">
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-100">
              <p className="text-lg text-gray-700 leading-relaxed text-justify mb-6">
                {language === 'ru'
                  ? 'Компания ВОДОПРОВЕРКА уже более 15 лет оказывает профессиональные услуги по поверке счетчиков воды в Харькове. Мы специализируемся на метрологической поверке приборов учета холодной и горячей воды с использованием сертифицированного оборудования. Наша команда состоит из опытных мастеров, которые имеют все необходимые лицензии и сертификаты для проведения официальной поверки.'
                  : 'Компанія ВОДОПОВІРКА вже більше 15 років надає професійні послуги з повірки лічильників води у Харкові. Ми спеціалізуємося на метрологічній повірці приладів обліку холодної та гарячої води з використанням сертифікованого обладнання. Наша команда складається з досвідчених майстрів, які мають усі необхідні ліцензії та сертифікати для проведення офіційної повірки.'}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed text-justify mb-6">
                {language === 'ru'
                  ? 'Поверка счетчиков воды на дому осуществляется с использованием сертифицированного метрологического оборудования – переносных проливных установок (эталонов), которые ежегодно проходят аккредитацию и калибровку в ГП "Укрметртестстандарт". Каждый наш мастер оснащен этим современным оборудованием для проведения точных измерений.'
                  : 'Повірка лічильників води вдома здійснюється з використанням сертифікованого метрологічного обладнання – переносних проливних установок (еталонів), які щорічно проходять акредитацію та калібрування в ДП "Укрметртестстандарт". Кожен наш майстер оснащений цим сучасним обладнанням для проведення точних вимірювань.'}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed text-justify mb-6">
                {language === 'ru'
                  ? 'Мы гордимся тем, что ежегодно проводим более 14 000 поверок с процентом успеха 99.2%. Клиенты выбирают ВОДОПРОВЕРКА за надежность, профессионализм и справедливые цены. Все работы выполняются быстро, обычно в течение 15-20 минут, без демонтажа счетчиков и без срывания пломб.'
                  : 'Ми пишаємося тим, що щорічно проводимо більше 14 000 повірок з відсотком успіху 99.2%. Клієнти обирають ВОДОПОВІРКА за надійність, професіоналізм та справедливі ціни. Усі роботи виконуються швидко, зазвичай протягом 15-20 хвилин, без демонтажу лічильників та без зриву пломб.'}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed text-justify font-medium">
                {language === 'ru'
                  ? 'Важно отметить, что все выданные нами свидетельства о поверке ГАРАНТИРОВАННО принимаются всеми ресурсоснабжающими организациями города Харькова и всей Украины!'
                  : 'Важливо зазначити, що всі видані нами свідоцтва про повірку ГАРАНТОВАНО приймаються всіма ресурсопостачальними організаціями міста Харкова та всієї України!'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="prices" className="py-8 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">{content.prices.title}</h2>
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {content.prices.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-4 border-b last:border-b-0 hover:bg-gray-50">
                  <span className="text-gray-800 flex-grow">{item.service}</span>
                  <span className="font-semibold text-blue-600 text-right ml-4">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg mx-auto">
              <p className="text-xl leading-relaxed mb-6 text-justify">
                {language === 'ru'
                  ? 'Вам пришлось столкнуться с решением такого злободневного вопроса, как поверка счетчиков воды без снятия? Эврика, вы попали точно по адресу: на эту услугу мы предлагаем самые прозрачные цены в Харькове – от 590 грн за прибор!'
                  : 'Вам довелося зіткнутися з вирішенням такого актуального питання, як повірка лічильників води без зняття? Еврика, ви потрапили точно за адресою: на цю послугу ми пропонуємо найпрозоріші ціни в Харкові – від 590 грн за прилад!'}
              </p>
              <p className="text-lg text-gray-700 text-justify">
                {language === 'ru'
                  ? 'Один из наших мастеров сможет приехать к вам в самое ближайшее время после получения заявки и за 15-20 минут осуществить официальную поверку счетчиков холодной (ХВ) и горячей (ГВ) воды без демонтажа и распломбировки!'
                  : 'Один з наших майстрів зможе приїхати до вас найближчим часом після отримання заявки і за 15-20 хвилин здійснити офіційну повірку лічильників холодної (ХВ) та гарячої (ГВ) води без демонтажу та розпломбування!'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-10">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">{content.contact.title}</h2>
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                  {content.contact.form.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={orderForm.name}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                    formErrors.name ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
                  }`}
                  required
                />
                {formErrors.name && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {formErrors.name}
                  </p>
                )}
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="phone">
                  {content.contact.form.phone}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={orderForm.phone}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  placeholder="+380971234567"
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                    formErrors.phone ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
                  }`}
                  required
                />
                {formErrors.phone && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {formErrors.phone}
                  </p>
                )}
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="address">
                  {content.contact.form.address}
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={orderForm.address}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                    formErrors.address ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
                  }`}
                  required
                />
                {formErrors.address && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {formErrors.address}
                  </p>
                )}
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="service">
                  {content.contact.form.service}
                </label>
                <select
                  id="service"
                  name="service"
                  value={orderForm.service}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                >
                  {content.contact.serviceOptions.map((option, index) => (
                    <option key={index}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    {language === 'ru' ? 'Дата визита' : 'Дата візиту'}
                  </label>
                  <DatePicker
                    selected={orderForm.appointmentDate}
                    onChange={handleDateChange}
                    dateFormat="dd.MM.yyyy"
                    minDate={new Date()}
                    locale={language === 'ru' ? ru : uk}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                    placeholderText={language === 'ru' ? 'Выберите дату' : 'Оберіть дату'}
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    {language === 'ru' ? 'Время визита' : 'Час візиту'}
                  </label>
                  <DatePicker
                    selected={orderForm.appointmentTime}
                    onChange={handleTimeChange}
                    showTimeSelect
                    showTimeSelectOnly
                    timeIntervals={60}
                    timeCaption={language === 'ru' ? 'Время' : 'Час'}
                    dateFormat="HH:mm"
                    locale={language === 'ru' ? ru : uk}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                    placeholderText={language === 'ru' ? 'Выберите время' : 'Оберіть час'}
                    minTime={new Date(new Date().setHours(9, 0))}
                    maxTime={new Date(new Date().setHours(18, 0))}
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="message">
                  {content.contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={orderForm.message}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                  rows={4}
                ></textarea>
              </div>

              <p className="text-sm text-gray-600 mb-6">
                {language === 'ru' 
                  ? 'Отправляя сообщение, Вы разрешаете сбор и обработку персональных данных согласно ' 
                  : 'Відправляючи повідомлення, Ви дозволяєте збір та обробку персональних даних згідно '}
                <a href="/privacy-policy" className="text-blue-600 hover:text-blue-800 underline">
                  {language === 'ru' ? 'Политике конфиденциальности' : 'Політиці конфіденційності'}
                </a>
              </p>

              <button
                type="submit" disabled={submitting || Object.values(formErrors).some(error => error !== '')}
                className={`w-full bg-blue-600 text-white py-3 rounded-md font-semibold transition duration-300 ${
                  submitting || Object.values(formErrors).some(error => error !== '')
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-blue-700'
                }`}
              >
                {submitting ? content.contact.form.submitting : content.contact.form.submit}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">
            {language === 'ru' ? 'Отзывы наших клиентов' : 'Відгуки наших клієнтів'}
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            {language === 'ru' 
              ? 'Что говорят о нас клиенты на Google Maps' 
              : 'Що кажуть про нас клієнти на Google Maps'}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {reviews.map((review, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-lg p-6 relative hover:shadow-xl transition-shadow"
              >
                {/* Quote Icon */}
                <div className="absolute -top-4 right-6">
                  <div className="bg-blue-500 rounded-full p-2">
                    <Quote className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Review Content */}
                <div className="flex items-center mb-4">
                  <img 
                    src={review.image} 
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{review.name}</h3>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      className={`w-5 h-5 ${
                        i < review.rating 
                          ? 'text-yellow-400 fill-yellow-400' 
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>

          {/* Google Maps Link */}
          <div className="text-center mt-12">
            <a 
              href="https://maps.app.goo.gl/5n8GCdEgvBMTmp7A6" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {language === 'ru' 
                ? 'Смотреть все отзывы на Google Maps'
                : 'Дивитися всі відгуки на Google Maps'}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;