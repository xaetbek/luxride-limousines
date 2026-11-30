# LuxRide Limousines Website

A modern, responsive website for a luxury limousine service built with React, Vite, and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Components**: 
  - Navigation with smooth scrolling
  - Hero section with call-to-action buttons
  - Services showcase with detailed descriptions
  - Fleet gallery with vehicle details
  - Customer testimonials carousel
  - Contact form with booking capabilities
  - Comprehensive footer with links and information

## Sections

1. **Navigation Bar**: Sticky navigation with company branding and quick links
2. **Hero Section**: Eye-catching header with main value proposition
3. **Services**: Six different service categories (Airport, Corporate, Wedding, etc.)
4. **Fleet**: Showcase of available vehicles with specifications
5. **About Us**: Company history, values, and statistics
6. **Testimonials**: Customer reviews with interactive carousel
7. **Contact/Booking**: Contact form and company information
8. **Footer**: Complete footer with links, social media, and payment methods

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   The website will be available at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```
   This creates an optimized production build in the `dist` folder

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Customization

### Images
The website uses placeholder image URLs. To add your own images:
1. Add images to the `public` folder
2. Update the image paths in the components:
   - Hero.jsx: `/hero-limo.jpg`
   - Fleet.jsx: Various vehicle images
   - About.jsx: `/about-chauffeur.jpg`

### Company Information
Update the following in the components:
- Company name and tagline in `Nav.jsx` and `Footer.jsx`
- Phone numbers and email in `Contact.jsx` and `Footer.jsx`
- Address in `Contact.jsx` and `Footer.jsx`
- Social media links in `Footer.jsx`

### Colors and Styling
The website uses Tailwind CSS classes. Main color scheme:
- Primary: Gray/Neutral tones
- Backgrounds: White, Gray-50
- Text: Gray-900, Gray-600
- Accents: Gray-800

To change colors, update the Tailwind classes in the components.

## Technologies Used

- **React 19.1.1**: UI library
- **Vite 7.1.7**: Build tool and dev server
- **Tailwind CSS 4.1.16**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **ESLint**: Code linting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is ready for commercial use. Customize it for your limousine business!

## Next Steps

1. Replace placeholder content with your actual business information
2. Add real vehicle and service images
3. Integrate with a backend for form submissions
4. Add analytics tracking (Google Analytics, etc.)
5. Implement SEO optimizations
6. Connect payment processing for online bookings
7. Add a booking calendar system
8. Implement email notifications for bookings

## Support

For any questions or issues with the website, please contact the development team.