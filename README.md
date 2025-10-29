# EAccesoriesShop Auto Accessories Website

A modern, responsive e-commerce website for automotive accessories, inspired by eaccesoriesshop.com. Built with Bootstrap 5 and vanilla JavaScript.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Vehicle Selection**: Interactive vehicle selector (Tesla, Toyota, Rivian)
- **Product Showcase**: Dynamic product grid with filtering
- **Shopping Cart**: Functional shopping cart with localStorage persistence
- **Hero Carousel**: Auto-playing hero section with multiple slides
- **Modern UI**: Clean, professional design with smooth animations
- **Newsletter Signup**: Email subscription form
- **Social Media Integration**: Social media links in header and footer

## File Structure

```
eaccesoriesshop.com/
├── index.html          # Main homepage
├── css/
│   ├── bootstrap.min.css
│   └── style.css       # Custom styles
├── js/
│   ├── bootstrap.bundle.min.js
│   └── main.js         # Custom JavaScript
├── images/             # Image assets (add your logo here)
└── README.md
```

## Setup Instructions

1. **Add Your Logo**:
   - Place your logo image in the `images/` folder
   - Name it `logo.png` or update the path in `index.html`

2. **Customize Colors**:
   - Edit CSS variables in `css/style.css` (lines 2-10)
   - Primary color: `--primary-color: #FCB300;`
   - Secondary color: `--secondary-color: #232323;`

3. **Add Real Product Images**:
   - Replace placeholder images in `js/main.js`
   - Update the `products` array with your actual product data

4. **Update Contact Information**:
   - Edit phone and email in the top bar (index.html)
   - Update social media links

## Key Features Explained

### Vehicle Selection Popup
- Floating button in bottom-right corner
- Modal popup for selecting vehicle type
- Filters products based on selection
- Saves preference to localStorage

### Shopping Cart
- Add to cart functionality
- Cart count badge in header
- Persistent storage using localStorage
- Success notifications

### Product Grid
- 8 sample products included
- Star ratings and reviews
- Sale badges
- Responsive grid layout

### Hero Carousel
- Auto-rotating slides
- 3 different vehicle categories
- Gradient backgrounds
- Call-to-action buttons

## Customization Guide

### Adding New Products

Edit the `products` array in `js/main.js`:

```javascript
{
    id: 9,
    title: "Your Product Name",
    price: 99.99,
    oldPrice: 129.99,  // Optional
    image: "path/to/image.jpg",
    badge: "New",      // Optional: "Sale", "Hot", "New"
    rating: 4.5,
    reviews: 100,
    category: "tesla"  // "tesla", "toyota", or "rivian"
}
```

### Changing Navigation Menu

Edit the navbar section in `index.html` (around line 50-80)

### Modifying Footer

Edit the footer section in `index.html` (around line 250-290)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **Bootstrap 5**: Responsive framework
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome**: Icon library
- **Google Fonts**: Roboto font family

## Performance Features

- Optimized images (use WebP format for better performance)
- Minified CSS and JS
- Lazy loading ready
- LocalStorage for cart persistence
- Smooth animations with CSS transitions

## Future Enhancements

- [ ] Product detail pages
- [ ] Full shopping cart page
- [ ] Checkout process
- [ ] User authentication
- [ ] Product search functionality
- [ ] Product filtering and sorting
- [ ] Wishlist feature
- [ ] Customer reviews system
- [ ] Backend integration

## License

This is a demo project for educational purposes.

## Support

For questions or issues, please contact support@eaccesoriesshop.com

---

**Note**: This is a front-end template. For a fully functional e-commerce site, you'll need to integrate with a backend system or e-commerce platform like Shopify, WooCommerce, or a custom solution.

