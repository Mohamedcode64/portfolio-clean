export const extraConfig = {
    pageTitle: 'Extra',
    pageSubtitle: 'Additional features and information',

    pricing: {
        sectionTitle: 'Pricing Plans',
        plans: [
            {
                id: 1,
                title: 'Basic',
                price: '$29',
                period: '/month',
                features: [
                    'Up to 10 projects',
                    'Basic support',
                    '5GB storage',
                    'Email notifications'
                ],
                highlighted: false
            },
            {
                id: 2,
                title: 'Professional',
                price: '$79',
                period: '/month',
                features: [
                    'Unlimited projects',
                    'Priority support',
                    '50GB storage',
                    'Advanced analytics',
                    'Custom domain'
                ],
                highlighted: true
            },
            {
                id: 3,
                title: 'Enterprise',
                price: '$199',
                period: '/month',
                features: [
                    'Unlimited everything',
                    '24/7 dedicated support',
                    '500GB storage',
                    'Advanced analytics',
                    'Custom integrations'
                ],
                highlighted: false
            }
        ]
    },

    tabs: {
        sectionTitle: 'Information Tabs',
        items: [
            {
                id: 'tab1',
                label: 'Overview',
                content: 'This is the overview section. Here you can find general information about the services and features offered. Our platform provides comprehensive solutions tailored to your needs, ensuring maximum efficiency and productivity.'
            },
            {
                id: 'tab2',
                label: 'Details',
                content: 'Detailed information about our services. We offer cutting-edge technology, seamless integration, and robust security features. Our team is dedicated to providing the best experience possible with continuous updates and improvements.'
            }
        ]
    },

    table: {
        sectionTitle: 'Feature Comparison',
        headers: ['Feature', 'Basic', 'Professional', 'Enterprise'],
        rows: [
            ['Projects', '10', 'Unlimited', 'Unlimited'],
            ['Storage', '5GB', '50GB', '500GB'],
            ['Support', 'Basic', 'Priority', '24/7 Dedicated'],
            ['Analytics', '—', '✓', '✓'],
            ['Custom Domain', '—', '✓', '✓']
        ]
    },

    accordion: {
        sectionTitle: 'Frequently Asked Questions',
        items: [
            {
                id: 1,
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our encrypted payment gateway.'
            },
            {
                id: 2,
                question: 'Can I upgrade or downgrade my plan?',
                answer: 'Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades will be applied at the start of your next billing cycle.'
            },
            {
                id: 3,
                question: 'Is there a free trial available?',
                answer: 'Yes, we offer a 14-day free trial for all plans. No credit card required to start your trial.'
            },
            {
                id: 4,
                question: 'What is your refund policy?',
                answer: 'We offer a 30-day money-back guarantee. If you are not satisfied with our service, contact us within 30 days for a full refund.'
            }
        ]
    },

    calendar: {
        sectionTitle: 'Availability Calendar'
    }
};
