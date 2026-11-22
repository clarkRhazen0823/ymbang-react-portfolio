import { LuMail, LuMapPin, LuPhone } from 'react-icons/lu';

// eslint-disable-next-line no-unused-vars
const contactInfo = [
  {
    icon: LuMail,
    label: 'Email',
    value: 'clarkrhazen.ymbang0823@gmail.com',
    href: 'mailto:clarkrhazen.ymbang0823@gmail.com',
  },
  {
    icon: LuPhone,
    label: 'Phone',
    value: '+63 (950) 891-0331',
    href: 'tel:+639508910331',
  },
  {
    icon: LuMapPin,
    label: 'Location',
    value: 'Santa Barbara, Iloilo Province, Philippines',
    href: '#',
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      </div>
    </section>
  );
};
