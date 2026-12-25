import logo from '../../assets/footer_logo.svg';

export const Footer = () => {
  return (
    <section className="w-360 bg-footer-bg text-my-white pt-12.5 pb-10 mb-10 flex">
      <img src={logo} alt="logo" className="ms-20 me-39.5" />
      <ul className="flex">
        <li className="me-33 flex flex-col font-['Onest'] font-medium not-italic text-[16px] leading-none tracking-[0%] gap-1.5">
          <p>Роботи на колесах </p>
          <p>Роботи гусеничні</p>
          <p>Роботи крокуючі</p>
          <p>Роботи-маніпулятори</p>
          <p>Робо-платформи</p>
          <p>Міжплатні стійки</p>
          <p>Шестерні</p>
          <p>Колеса</p>
        </li>
        <li className="me-33 flex flex-col font-['Onest'] font-medium not-italic text-[16px] leading-none tracking-[0%] gap-1.5">
          <p>Про нас</p>
          <p>Оплата та доставка</p>
          <p>Гарантія і повернення</p>
          <p>Контактна інформація</p>
          <p>Блог</p>
          <p>Публічна оферта</p>
        </li>
        <li className="me-33 flex flex-col font-['Onest'] font-medium not-italic text-[16px] leading-none tracking-[0%] gap-1.5">
          <p>Контактна інформація</p>
          <p>+38 073 100 23 41</p>
          <p>squad-robots@gmail.com</p>
          <p>м. Київ, вул. Гришка, 3-А</p>
        </li>
      </ul>
    </section>
  );
};
