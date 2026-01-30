/**
 * Editable Resume page content.
 * - Education: year, title, university, description
 * - Experience: date range, job title, company, description
 * - Design Skills: name, percentage
 * - Coding Skills: name, percentage
 */

export const YEARS_OF_EXPERIENCE = '6 Years of Experience';

export const EDUCATION = [
  {
    id: '1',
    year: '2010',
    title: 'Specialization Course',
    university: 'University of Studies',
    description: 'Mauris magna sapien, pharetra consectetur fringilla vitae, interdum sed tortor.',
  },
  {
    id: '2',
    year: '2009',
    title: 'Specialization Course',
    university: 'University of Studies',
    description: 'Mauris magna sapien, pharetra consectetur fringilla vitae, interdum sed tortor.',
  },
  {
    id: '3',
    year: '2008',
    title: 'Specialization Course',
    university: 'University of Studies',
    description: 'Mauris magna sapien, pharetra consectetur fringilla vitae, interdum sed tortor.',
  },
];

export const EXPERIENCE = [
  {
    id: '1',
    dateRange: 'Dec 2012 - Current',
    title: 'Frontend-developer',
    company: 'Web Agency',
    description: 'Mauris magna sapien, pharetra consectetur fringilla vitae, interdum sed tortor.',
  },
  {
    id: '2',
    dateRange: 'Dec 2011 - Nov 2012',
    title: 'Web Designer',
    company: 'Apple Inc.',
    description: 'Mauris magna sapien, pharetra consectetur fringilla vitae, interdum sed tortor.',
  },
  {
    id: '3',
    dateRange: 'Jan 2010 - Dec 2011',
    title: 'Graphic Designer',
    company: 'Web Agency',
    description: 'Mauris magna sapien, pharetra consectetur fringilla vitae, interdum sed tortor.',
  },
];

export const DESIGN_SKILLS = [
  { id: '1', name: 'Web Design', percentage: 95 },
  { id: '2', name: 'Graphic Design', percentage: 80 },
  { id: '3', name: 'Print Design', percentage: 75 },
];

export const CODING_SKILLS = [
  { id: '1', name: 'HTML5', percentage: 100 },
  { id: '2', name: 'CSS3', percentage: 90 },
  { id: '3', name: 'jQuery', percentage: 85 },
  { id: '4', name: 'Wordpress', percentage: 70 },
  { id: '5', name: 'PHP', percentage: 65 },
];

export const CV_URL = '#'; // Update with actual CV download link
