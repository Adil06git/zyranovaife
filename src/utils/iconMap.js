import {
  Globe,
  Smartphone,
  Sparkles,
  Share2,
  Video,
  Code2,
  ShieldCheck,
  Cpu,
  Activity,
  Layers,
  Database,
  Lock,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  Smartphone,
  Sparkles,
  Share2,
  Video,
  Code2,
  ShieldCheck,
  Cpu,
  Activity,
  Layers,
  Database,
  Lock,
};

export function getServiceIcon(iconName) {
  return ICON_MAP[iconName] || Code2;
}
