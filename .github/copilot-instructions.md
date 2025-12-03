# Pizzaria da Cici - AI Coding Instructions

## Project Overview
Simple static website for Pizzaria da Cici - a Brazilian pizza shop. Three-file architecture: `index.html`, `estilo.css`, `main.js`.

## Architecture & File Organization
- **index.html**: Single-page layout containing all content sections
- **estilo.css**: All styling, including responsive design
- **main.js**: Client-side interactivity (menu interactions, order calculations, form validation)

## Language & Localization
- **Primary language**: Portuguese (Brazil)
- All UI text, comments, and variable names should be in Portuguese
- Currency format: `R$` (Brazilian Real) with comma for decimals (e.g., `R$ 45,90`)

## Development Conventions

### HTML Structure
- Use semantic HTML5 elements (`<header>`, `<nav>`, `<section>`, `<footer>`)
- Class naming: descriptive Portuguese names (e.g., `menu-pizza`, `botao-pedido`)
- Include viewport meta tag for mobile responsiveness

### CSS Patterns
- Mobile-first responsive design
- Use CSS custom properties (variables) for colors and common values
- Class-based styling (avoid IDs for styling)
- Common pizza shop color scheme: warm reds, yellows, and earth tones

### JavaScript Guidelines
- Vanilla JavaScript (no frameworks)
- Event-driven architecture for user interactions
- Functions named in Portuguese with camelCase (e.g., `calcularPreco`, `validarPedido`)
- Use modern ES6+ features (arrow functions, template literals, const/let)

## Common Features for Pizza Shop Websites
- Menu display with pizza categories (traditional, especial, doce)
- Price calculator for different sizes (pequena, média, grande, família)
- Order form with delivery/pickup options
- Contact information and business hours
- Image gallery of pizzas

## Testing Workflow
- Open `index.html` directly in browser for testing
- Test responsive design using browser DevTools (mobile, tablet, desktop views)
- Validate forms and calculations before deployment

## Project-Specific Notes
- Keep it simple: this is a static site, no backend required
- Focus on clarity and ease of use for customers
- Optimize images for web to maintain fast loading times
