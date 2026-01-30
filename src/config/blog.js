/**
 * Blog page data
 * - Blog posts with title, cover image, content, metadata
 * - Images stored in public/images/blog/
 */

export const BLOG_TITLE = 'My Blog';

export const BLOG_CATEGORIES = ['All', 'Design', 'Development', 'Tutorial', 'Case Study'];

export const BLOG_POSTS = [
  {
    id: 1,
    title: 'Bootstrap is the Most Popular Framework',
    category: 'Development',
    coverImage: '/images/blog/blog-1.jpg',
    date: 'May 15, 2024',
    author: 'Alex Smith',
    excerpt: 'Learn why Bootstrap remains the top choice for web developers worldwide.',
    content: `
      <h2>Getting Started with Bootstrap</h2>
      <p>Bootstrap is the most widely used CSS framework for creating responsive and mobile-first websites. With its extensive component library and powerful grid system, developers can build modern interfaces quickly and efficiently.</p>
      
      <h3>Key Features</h3>
      <ul>
        <li>Responsive 12-column grid system</li>
        <li>Pre-built UI components</li>
        <li>Cross-browser compatibility</li>
        <li>Comprehensive documentation</li>
        <li>Active community support</li>
      </ul>
      
      <p>The framework comes with ready-to-use components like buttons, forms, navigation bars, and cards that can be customized to match your design requirements. This significantly reduces development time while maintaining code quality.</p>
      
      <h3>Why Choose Bootstrap?</h3>
      <p>Bootstrap has been the industry standard for years because it offers a perfect balance between flexibility and ease of use. Whether you're building a simple landing page or a complex web application, Bootstrap provides the tools you need.</p>
      
      <p>Its large ecosystem and community support ensure that you'll find solutions to almost any problem. Plus, continuous updates and improvements keep it relevant in the ever-changing web development landscape.</p>
    `,
    tags: ['Bootstrap', 'CSS', 'Web Development', 'Framework'],
  },
  {
    id: 2,
    title: 'One Framework, Every Device',
    category: 'Design',
    coverImage: '/images/blog/blog-2.jpg',
    date: 'May 10, 2024',
    author: 'Jane Doe',
    excerpt: 'Responsive design principles for cross-device compatibility.',
    content: `
      <h2>Responsive Design in Modern Web Development</h2>
      <p>In today's digital landscape, users access websites from various devices with different screen sizes. A truly professional web application must provide an optimal viewing experience across all devices.</p>
      
      <h3>The Mobile-First Approach</h3>
      <p>The mobile-first approach has become the standard in web design. By starting with mobile layouts and progressively enhancing for larger screens, designers ensure that the core experience works perfectly on all devices.</p>
      
      <p>This methodology not only improves accessibility but also encourages developers to focus on essential content and functionality, resulting in cleaner and more efficient designs.</p>
      
      <h3>Implementation Strategies</h3>
      <ul>
        <li>Use flexible grids and layouts</li>
        <li>Implement media queries effectively</li>
        <li>Optimize images for different resolutions</li>
        <li>Test across multiple devices</li>
        <li>Consider touch interactions on mobile</li>
      </ul>
      
      <p>By following these principles, developers can create web experiences that work seamlessly across phones, tablets, and desktop computers.</p>
    `,
    tags: ['Responsive Design', 'Mobile', 'UX', 'Web Design'],
  },
  {
    id: 3,
    title: 'Designed for Everyone, Everywhere',
    category: 'Design',
    coverImage: '/images/blog/blog-3.jpg',
    date: 'May 5, 2024',
    author: 'Mike Johnson',
    excerpt: 'Inclusive design principles for accessibility.',
    content: `
      <h2>Building Accessible Web Experiences</h2>
      <p>Accessibility is not an afterthought—it's a fundamental aspect of good design. Creating websites that are usable by everyone, regardless of their abilities, is both ethical and good business.</p>
      
      <h3>Accessibility Standards</h3>
      <p>Web Content Accessibility Guidelines (WCAG) provide a framework for making web content more accessible. Following these guidelines ensures that your website can be used by people with various disabilities.</p>
      
      <h3>Key Considerations</h3>
      <ul>
        <li>Proper color contrast ratios</li>
        <li>Keyboard navigation support</li>
        <li>Semantic HTML markup</li>
        <li>Alternative text for images</li>
        <li>Logical heading hierarchy</li>
      </ul>
      
      <p>When you design with accessibility in mind, you create better experiences for everyone. Users with disabilities, elderly users, and those on slower connections all benefit from accessible design.</p>
    `,
    tags: ['Accessibility', 'WCAG', 'Inclusive Design', 'Best Practices'],
  },
  {
    id: 4,
    title: 'An Introduction to PostCSS',
    category: 'Tutorial',
    coverImage: '/images/blog/blog-4.jpg',
    date: 'April 28, 2024',
    author: 'Sarah Williams',
    excerpt: 'Learn how PostCSS can transform your CSS workflow.',
    content: `
      <h2>Understanding PostCSS</h2>
      <p>PostCSS is a tool for transforming CSS with JavaScript. It's a powerful tool that allows you to write more efficient and maintainable CSS code through plugins and extensions.</p>
      
      <h3>What is PostCSS?</h3>
      <p>PostCSS parses CSS and transforms it using JavaScript plugins. These plugins can add vendor prefixes, process variables, optimize code, and much more. It's a flexible tool that integrates well into modern build processes.</p>
      
      <h3>Popular PostCSS Plugins</h3>
      <ul>
        <li>Autoprefixer - Adds vendor prefixes automatically</li>
        <li>Tailwind CSS - Utility-first CSS framework</li>
        <li>cssnano - CSS minification</li>
        <li>PreCSS - SCSS-like syntax</li>
        <li>PostCSS Preset Env - Use future CSS today</li>
      </ul>
      
      <p>By leveraging PostCSS, developers can write cleaner, more maintainable CSS while benefiting from automated optimizations and enhancements.</p>
    `,
    tags: ['PostCSS', 'CSS', 'Development', 'Tutorial'],
  },
  {
    id: 5,
    title: 'Original and Innovative Web Layouts',
    category: 'Case Study',
    coverImage: '/images/blog/blog-5.jpg',
    date: 'April 20, 2024',
    author: 'Chris Brown',
    excerpt: 'Exploring creative approaches to web layout design.',
    content: `
      <h2>Breaking the Grid: Creative Web Layouts</h2>
      <p>While the traditional grid system provides structure and consistency, innovative layouts push boundaries and create memorable user experiences. The key is balancing creativity with usability.</p>
      
      <h3>Layout Trends</h3>
      <p>Modern web design is moving beyond the standard sidebar layout. Asymmetrical layouts, overlapping content, and creative use of white space create more dynamic and engaging designs.</p>
      
      <h3>Design Principles</h3>
      <ul>
        <li>Maintain visual hierarchy</li>
        <li>Ensure responsive flexibility</li>
        <li>Consider user flow and navigation</li>
        <li>Test across different screen sizes</li>
        <li>Keep accessibility in mind</li>
      </ul>
      
      <p>The most successful websites balance innovation with usability, creating designs that are both beautiful and functional.</p>
    `,
    tags: ['Web Design', 'Layout', 'CSS Grid', 'Innovation'],
  },
  {
    id: 6,
    title: 'Creative and Innovative Navigation Designs',
    category: 'Design',
    coverImage: '/images/blog/blog-6.jpg',
    date: 'April 12, 2024',
    author: 'Emily Davis',
    excerpt: 'Modern navigation patterns that enhance user experience.',
    content: `
      <h2>Next-Generation Navigation Design</h2>
      <p>Navigation is a critical component of user experience. Well-designed navigation systems help users find what they need efficiently while contributing to the overall aesthetic of the website.</p>
      
      <h3>Navigation Patterns</h3>
      <p>Modern navigation has evolved beyond simple horizontal menus. Today's designs include mega menus, sticky navbars, drawer menus, and breadcrumb navigation, each serving different purposes.</p>
      
      <h3>Best Practices</h3>
      <ul>
        <li>Keep navigation simple and intuitive</li>
        <li>Provide clear visual feedback</li>
        <li>Ensure mobile-friendly navigation</li>
        <li>Use consistent styling</li>
        <li>Consider accessibility requirements</li>
      </ul>
      
      <p>Thoughtful navigation design reduces user confusion and creates a seamless browsing experience across all devices.</p>
    `,
    tags: ['Navigation', 'UX Design', 'User Experience', 'Web Design'],
  },
];
