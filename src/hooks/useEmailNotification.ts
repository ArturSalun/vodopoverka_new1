import { useEffect } from 'react';
import { useSupabase } from '../context/SupabaseContext';
import { init, send } from '@emailjs/browser';

export function useEmailNotification() {
  const { supabase } = useSupabase();

  useEffect(() => {
    init("iQbJXSREl_Ju6RlUg");

    const subscription = supabase
      .channel('service_requests_changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'service_requests'
        },
        async (payload) => {
          const newRequest = payload.new;
          
          try {
            const templateParams = {
              to_email: 'vodopoverka@gmail.com',
              from_name: newRequest.name,
              phone: newRequest.phone,
              service: newRequest.service_type,
              address: newRequest.address,
              message: newRequest.message || 'Нет сообщения',
              appointment_date: newRequest.appointment_date || 'Не указана',
              appointment_time: newRequest.appointment_time || 'Не указано'
            };

            await send(
              'service_ne73d1l',
              'template_ul66qtb',
              templateParams
            );
          } catch (error) {
            console.error('Error sending notification email:', error);
          }
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]);
}