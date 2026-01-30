/**
 * Editable About page content.
 * - About intro: role + description (below section header).
 * - Services: title + desc per card. Icons stay fixed.
 * - Clients: name + logo (path or null). Use /images/clients/name.png etc.
 * - Testimonials: id, text, name, title, image (path or null).
 * - CV URL for download button.
 */

import {
  IconDesktop,
  IconCamera,
  IconLightbulb,
  IconMegaphone,
  IconSmile,
  IconClock,
  IconTrophy,
  IconCoffee,
} from '../components/icons';

export const aboutRole = 'I am Web Designer @ Company.com';
export const aboutDescription = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';

export const INFO_ITEMS = [
  { label: 'Age', value: '29' },
  { label: 'Residence', value: 'USA' },
  { label: 'Address', value: 'Address placeholder' },
  { label: 'e-mail', value: 'email@example.com', href: 'mailto:email@example.com' },
  { label: 'Phone', value: '+0 000 000 00 00' },
  { label: 'Skype', value: 'skype_id' },
  { label: 'Freelance', value: 'Available' },
];

export const SERVICES = [
  { Icon: IconDesktop, title: 'Web Design', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.' },
  { Icon: IconCamera, title: 'Photography', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.' },
  { Icon: IconLightbulb, title: 'Creativity', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.' },
  { Icon: IconMegaphone, title: 'Advertising', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.' },
];

/** Each client: { name, logo } — logo is path (e.g. /images/clients/mountain.png) or null for gray placeholder. */
export const CLIENTS = [
  { name: 'Mountain', logo: null },
  { name: 'Hamburger', logo: null },
  { name: 'McQueen', logo: null },
  { name: 'Pacific Coast', logo: null },
  { name: 'Pompadour', logo: null },
  { name: 'Vintage', logo: null },
];

/**
 * Each testimonial: { id, text, name, title, image } — image is path or null.
 * Edit text, name, title, image to update the slider. Add/remove items as needed.
 */
export const TESTIMONIALS = [
  { id: '1', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', name: 'Maria Richardson', title: "LINDSEY'S LUMBER", image: null },
  { id: '2', text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor.', name: 'John Doe', title: 'ACME CORP', image: null },
  { id: '3', text: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde.', name: 'Jane Smith', title: 'DESIGN CO', image: null },
  { id: '4', text: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores.', name: 'Alex Morgan', title: 'STUDIO X', image: null },
  { id: '5', text: 'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae.', name: 'Sarah Chen', title: 'INNOVATE LTD', image: null },
  { id: '6', text: 'Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.', name: 'James Wilson', title: 'CREATIVE HUB', image: null },
];

export const FUN_FACTS = [
  { Icon: IconSmile, title: 'Happy Clients', value: '1,024' },
  { Icon: IconClock, title: 'Working Hours', value: '6,256' },
  { Icon: IconTrophy, title: 'Awards Won', value: '21' },
  { Icon: IconCoffee, title: 'Coffee Consumed', value: '20,000' },
];

export const CV_URL = '/cv/Abdallah-ElHassany-CV.pdf';
