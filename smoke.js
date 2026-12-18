/* Комплект agenda-expediente-dental-mexico. Аналитику ставит контейнер Google Tag Manager (СМ-09 «Смоков»):
   код контейнера стоит в каждой странице, smoke.js только кладёт события в dataLayer.
   Форма почты заводится основной сессией (П-84); пока FORM_ID пуст — красная полоса. */
window.SMOKE = {
  KIT: "agenda-expediente-dental-mexico",
  GTM_ID: "GTM-TQSDMXL4",  /* контейнер Google Tag Manager этого комплекта — номер дают «Смоки» (СМ-09); пока пусто — предупреждение в консоли */
  FORM_ID: "6b2152c0c45c0731a59da192"   /* Яндекс.Форма «сообщить о запуске», одно поле; после отправки — переход на экран оплаты с ?sent=1 */
};

/* Движок — общий, грузится страницей следом за этим файлом: https://super-romeo.github.io/smoki-base/v1/smoke-gtm.js (СМ-23). */
