# Peramuthan Nursery Garden - Website

A beautiful, responsive, and modern website for a nursery garden business that sells fruit plants, flower plants, medicinal plants, and trees.

## 🌿 Features

### Pages
- **Home** - Welcome page with hero section, features overview, category preview, and featured preferred place section
- **About** - Information about the business, mission, vision, and specialties
- **Plants** - Comprehensive plant catalog with 4 categories:
  - 🥭 Fruit Plants
  - 🌹 Flower Plants
  - 🌿 Medicinal Plants
  - 🌳 Trees
- **Contact** - Contact information and inquiry form

### Design Features
- ✨ Modern, clean UI with nature-inspired green color scheme
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Beautiful gradient backgrounds and smooth animations
- 🎯 Hover effects on interactive elements
- ♿ Accessible and user-friendly interface
- 🚀 Fast loading and optimized performance

### Functionality
- 📧 Contact form with validation
- 📬 Newsletter subscription form
- 📞 Multiple contact methods (phone, email, address)
- 🏷️ Badges showing retail and wholesale availability
- 🌐 Smooth scrolling navigation
- 📱 Mobile-responsive hamburger menu
- 🔄 Form field validation and feedback
- 🎯 Plant inquiry system with pre-filled messages

## 📁 Project Structure

```
nursery/
│
├── index.html           # Home page
├── about.html           # About Us page
├── plants.html          # Plants catalog page
├── contact.html         # Contact and inquiry page
├── styles.css           # Main stylesheet with responsive design
├── script.js            # JavaScript for interactivity
└── README.md           # This file
```

## 🎨 Color Scheme

- **Primary Green**: #1e5631 (Dark forest green)
- **Secondary Green**: #2d7e4a (Medium forest green)
- **Accent Green**: #6fa86f (Light forest green)
- **Light Green**: #e8f5e9 (Very light green background)
- **White**: #ffffff (Main background)

## 🚀 Getting Started

### Option 1: Open in Browser
1. Download or clone the project files
2. Open `index.html` in your web browser
3. Navigate through the pages using the menu

### Option 2: Use Live Server (Recommended)
1. Install VS Code extension: "Live Server"
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Your default browser will open with the website

### Option 3: Use Python Server
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open `http://localhost:8000` in your browser

## 📱 Responsive Breakpoints

- **Desktop**: Full layout (1200px+)
- **Tablet**: Optimized for tablets (768px - 1199px)
- **Mobile**: Mobile-first responsive (Below 768px)
- **Small Mobile**: Extra optimization for small screens (Below 480px)

## 🔧 Customization

### Update Contact Information
Edit the contact details in all pages:
- Phone: `9025452844 / 9500377792`
- Email: `info@peramuthannursery.com`
- Address: `City Garden, Nursery Lane, Garden District`

### Change Business Name
Search and replace "Peramuthan Nursery Garden" with your business name

### Add Plant Images
Replace emoji plant icons in `.plant-image` divs with actual images:
```html
<!-- Instead of: -->
<div class="plant-image">🥭</div>

<!-- Use: -->
<div class="plant-image">
    <img src="path/to/plant-image.jpg" alt="Plant Name">
</div>
```

### Customize Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #1e5631;
    --secondary-color: #2d7e4a;
    /* ... more variables */
}
```

## 📝 Plant Catalog Structure

Each plant card includes:
- Plant emoji icon (replace with images)
- Plant name
- Short description
- Plant details (height, yield/bloom time)
- "Enquire" button

### Adding New Plants
Copy and paste a plant card and modify:
```html
<div class="plant-card">
    <div class="plant-image">🌱</div>
    <h3>Plant Name</h3>
    <p class="plant-desc">Description</p>
    <div class="plant-details">
        <p><strong>Height:</strong> X feet</p>
        <p><strong>Yield:</strong> X years</p>
    </div>
    <button class="btn btn-small">Enquire</button>
</div>
```

## 🛠️ JavaScript Features

### Mobile Menu Toggle
- Hamburger menu on mobile devices
- Click outside to close
- Smooth transitions

### Form Validation
- Required field validation
- Email format verification
- Phone number validation
- Real-time feedback

### Plant Inquiry System
- Click "Enquire" on any plant
- Automatically redirects to contact form
- Pre-fills with plant name
- Can be used across pages

### Smooth Scrolling
- All anchor links scroll smoothly
- Category links jump to sections
- Mobile-friendly scroll behavior

### Animations
- Fade-in animations on scroll
- Hover effects on cards
- Smooth transitions throughout
- Loading animations

## 📧 Contact Form Integration

The contact form currently displays a success message. To enable email sending:

### Option 1: Use FormSubmit
Replace form in `contact.html`:
```html
<form class="contact-form" action="https://formsubmit.co/YOUR_EMAIL@gmail.com" method="POST">
    <!-- Form fields remain the same -->
</form>
```

### Option 2: Use Web3Forms
```html
<form class="contact-form" action="https://api.web3forms.com/submit" method="POST">
    <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY">
    <!-- Form fields remain the same -->
</form>
```

### Option 3: Backend Integration
Connect to your server/backend to process form submissions and send emails.

## ♿ Accessibility Features

- Semantic HTML structure
- Proper heading hierarchy
- Alt text support (can be added for images)
- Keyboard navigation support
- Sufficient color contrast
- Focus visible on interactive elements
- Mobile-friendly touch targets

## 📊 Page Sections

### Home Page
1. Navigation Bar
2. Hero Section with CTA buttons
3. Why Choose Us (Features)
4. Category Preview
5. Call to Action
6. Footer

### About Page
1. Navigation Bar
2. Page Header
3. About Content
4. Why Choose Us (6 reasons)
5. Specialties Section
6. Statistics
7. Footer

### Plants Page
1. Navigation Bar
2. Page Header
3. Fruit Plants Section (6 varieties)
4. Flower Plants Section (6 varieties)
5. Medicinal Plants Section (6 varieties)
6. Trees Section (6 varieties)
7. Call to Action
8. Footer

### Contact Page
1. Navigation Bar
2. Page Header
3. Contact Info + Contact Form
4. Wholesale Opportunities
5. Newsletter Signup
6. Footer

## 🎯 SEO Optimization

- Semantic HTML elements
- Descriptive page titles
- Meta descriptions
- Proper heading structure
- Image alt text support

## ⚡ Performance

- Lightweight CSS and JavaScript
- No external dependencies (except Font Awesome icons)
- Optimized animations
- Mobile-first responsive design
- Fast page load times

## 🔒 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 License

This template is free to use and customize for your business.

## 🤝 Support

For customization or additional features, consider:
- Adding image upload functionality
- Implementing backend for form processing
- Adding e-commerce functionality
- Integrating with CMS
- Adding blog section
- Multi-language support

## 📞 Getting Started

1. **Replace Contact Information**: Update phone, email, and address
2. **Add Images**: Replace emoji icons with actual plant photos
3. **Customize Colors**: Modify CSS variables to match your brand
4. **Deploy**: Upload to your hosting provider
5. **Domain**: Point your domain to the hosting

## 🌟 Tips for Best Results

- Use high-quality plant images
- Keep descriptions concise and engaging
- Update pricing information regularly
- Add testimonials from happy customers
- Share on social media
- Collect customer feedback
- Monitor website analytics

---

**Created with 💚 for Peramuthan Nursery Garden**

For more information, visit: [Your Website URL]
Contact: +91-9876543210
Email: info@peramuthannursery.com
