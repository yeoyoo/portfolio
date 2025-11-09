# Portfolio Website

A professional portfolio website built with React and Vite, designed for Deployment Strategists in Business Development.

## Features

- **Modern React Application**: Built with React 19 and Vite for optimal performance
- **Responsive Design**: Fully responsive layout that works on all devices
- **Professional Sections**:
  - Hero section with call-to-action
  - About section with key highlights
  - Experience timeline
  - Projects & case studies showcase
  - Skills categorization
  - Contact information
- **Smooth Navigation**: Smooth scrolling between sections
- **GitHub Pages Ready**: Pre-configured for easy deployment

## Customization

All portfolio content is located in `src/App.jsx`. Update the `portfolioData` object with your information:

```javascript
const portfolioData = {
  name: "Your Name",
  title: "Deployment Strategist | Business Development",
  email: "your.email@example.com",
  linkedin: "https://linkedin.com/in/yourprofile",
  github: "https://github.com/yourusername",
  // ... add your experience, projects, and skills
}
```

### Sections to Customize:

1. **Personal Information**: Update name, title, email, LinkedIn, and GitHub links
2. **About Section**: Edit your summary and key highlights
3. **Experience**: Add your work history with achievements
4. **Projects**: Showcase your key projects and their impact
5. **Skills**: Categorize your skills and expertise
6. **Styling**: Modify colors in `src/App.css` (look for color codes like `#667eea` and `#764ba2`)

## Local Development

### Prerequisites
- Node.js (v20 or higher recommended)
- npm or yarn

### Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

The application will automatically reload when you make changes to the code.

## Deployment to GitHub Pages

### Initial Setup

1. **Create a GitHub repository** named `portfolio` (or any name you prefer)
   - Go to GitHub and create a new repository
   - Don't initialize it with README, .gitignore, or license

2. **Initialize Git in your project** (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
```

3. **Connect to your GitHub repository**:
```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Deploy to GitHub Pages

Once your code is on GitHub, deploy with a single command:

```bash
npm run deploy
```

This command will:
1. Build your portfolio (`npm run build`)
2. Deploy the build folder to the `gh-pages` branch
3. Make your site available at `https://YOUR_USERNAME.github.io/portfolio`

### Enable GitHub Pages

After running `npm run deploy`, you need to enable GitHub Pages in your repository settings:

1. Go to your repository on GitHub
2. Click on "Settings"
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select the `gh-pages` branch
5. Click "Save"

Your portfolio will be live at `https://YOUR_USERNAME.github.io/portfolio` in a few minutes!

### Custom Domain (Optional)

If you want to use a custom domain:

1. Create a file named `public/CNAME` with your domain name:
```
yourdomain.com
```

2. Update `vite.config.js` to use root base:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/', // Changed from '/portfolio/'
})
```

3. Update `package.json` homepage:
```json
"homepage": "https://yourdomain.com",
```

4. Configure your domain's DNS settings to point to GitHub Pages
5. Run `npm run deploy` again

## Project Structure

```
portfolio/
├── public/              # Static assets
├── src/
│   ├── App.jsx         # Main component with all portfolio content
│   ├── App.css         # Styling for the portfolio
│   ├── index.css       # Global styles
│   └── main.jsx        # Application entry point
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
└── README.md           # This file
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run deploy` - Deploy to GitHub Pages
- `npm run lint` - Run ESLint

## Technologies Used

- **React 19** - JavaScript library for building user interfaces
- **Vite** - Next-generation frontend tooling
- **CSS3** - Modern styling with animations and gradients
- **GitHub Pages** - Free hosting for static websites

## Tips for Recruiters

When sharing your portfolio with recruiters:

1. **Use the direct link**: Share `https://YOUR_USERNAME.github.io/portfolio`
2. **Update regularly**: Run `npm run deploy` after making changes
3. **Test on mobile**: Ensure it looks good on all devices
4. **Keep content current**: Regularly update your projects and experience
5. **Customize the color scheme**: Make it match your personal brand

## Troubleshooting

### Portfolio not showing up after deployment
- Check that GitHub Pages is enabled in repository settings
- Ensure the `gh-pages` branch exists
- Wait a few minutes for GitHub to process the deployment

### Styles not loading correctly
- Verify `base: '/portfolio/'` is set in `vite.config.js`
- Check that `homepage` in `package.json` matches your repository name

### Build errors
- Run `npm install` to ensure all dependencies are installed
- Check for any syntax errors in your customized content
- Make sure all required fields in `portfolioData` are filled

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please open an issue on GitHub or refer to the documentation:
- [Vite Documentation](https://vite.dev/)
- [React Documentation](https://react.dev/)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
