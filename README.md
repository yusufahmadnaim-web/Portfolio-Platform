# Creative Agency Portfolio

A modern, responsive portfolio website for a creative agency built with React, Vite, and styled with CSS. Features dark/light theme toggle, contact form, and showcase of services and projects.

## Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices.
- **Theme Toggle**: Switch between light and dark modes.
- **Contact Form**: Functional form with validation and reset.
- **Component-Based Architecture**: Modular React components for maintainability.
- **Custom Hooks**: Reusable hooks for form management.
- **Context API**: Global state management for theme.
- **Unit Tests**: Comprehensive tests with Jest and React Testing Library.

## Technologies Used

- React 19
- Vite
- CSS (with responsive media queries)
- Jest & React Testing Library
- Context API for state management

## Setup Instructions

1. **Clone the repository**:

   ```bash
   git clone https://github.com/yourusername/creative-agency-portfolio.git
   cd creative-agency-portfolio
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build for production**:

   ```bash
   npm run build
   npm run preview
   ```

5. **Run tests**:
   ```bash
   npm test
   ```

## Usage

- Navigate through the site using the header menu.
- Toggle between light and dark themes using the button in the header.
- Fill out the contact form to send inquiries (currently shows an alert; integrate with a backend for real functionality).
- View the portfolio section to see sample projects.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Portfolio.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── context/             # React Context for global state
│   └── ThemeContext.jsx
├── hooks/               # Custom React hooks
│   └── useForm.js
├── __tests__/           # Unit tests
├── App.jsx              # Main app component
├── main.jsx             # App entry point
└── index.css            # Global styles
```

## Known Limitations

- Contact form currently uses a placeholder alert; requires backend integration for email sending.
- Portfolio projects are hardcoded; should be fetched from an API or CMS.
- No routing implemented; uses anchor links for navigation.
- Images are placeholder paths; replace with actual assets.
- Accessibility: Could be improved with ARIA labels and keyboard navigation.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes and add tests.
4. Run tests: `npm test`.
5. Submit a pull request.

## License

This project is open source and available under the [MIT License](LICENSE).
