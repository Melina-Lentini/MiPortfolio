import { useRef, useEffect, useState } from 'react';
import { Mail, Linkedin, MapPin, ExternalLink, Briefcase } from 'lucide-react';

function useVisible() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    value: 'melina.lentini@icloud.com',
    href: 'mailto:melina.lentini@icloud.com',
    color: 'fuchsia',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/melinalentini',
    href: 'https://linkedin.com/in/melinalentini',
    color: 'pink',
  },
  {
    icon: MapPin,
    label: 'Ubicación',
    value: 'San Martín, Buenos Aires, Argentina',
    href: null,
    color: 'gray',
  },
];

const communityAndProfiles = [
  {
    label: 'Hack The Box — Embajadora',
    badge: 'HTB',
    href: 'https://app.hackthebox.com/public/users/514482',
    color: 'fuchsia',
  },
  {
    label: 'ThreatX Security — Co-Fundadora',
    badge: 'TX',
    href: 'https://www.threatxsecurity.com/',
    color: 'pink',
  },
];

const colorMap: Record<string, string> = {
  fuchsia: 'bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-400 hover:border-fuchsia-500/50',
  pink: 'bg-pink-500/10 border-pink-500/20 text-pink-400 hover:border-pink-500/50',
  gray: 'bg-gray-800/60 border-gray-700 text-gray-300',
};

export default function Contact() {
  const { ref, visible } = useVisible();

  return (
    <section id="contact" ref={ref as React.RefObject<HTMLElement>} className="py-24 px-4">
      <div className="max-w-6xl
