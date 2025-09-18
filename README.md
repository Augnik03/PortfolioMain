# Advanced Interactive Portfolio

A highly memorable, dual-view portfolio website that starts with a realistic browser error illusion, transforms into an origami animation, and then offers two distinct experiences: a clean HR-friendly view and an advanced terminal interface for developers. Built with Next.js, TypeScript, and Tailwind CSS following the "Elegant Trojan Horse" principle.

## 🎭 The Experience

### 1. The Browser Error Illusion
- **Realistic Error Page**: High-fidelity simulation of "This site can't be reached" error
- **Origami Transformation**: The error page folds into an origami bird using Lottie animations
- **Fly-Off Animation**: The bird performs a graceful exit using GSAP animations
- **Accessibility**: Respects `prefers-reduced-motion` for users with motion sensitivity

### 2. Dual Portfolio Views

#### HR-Friendly View
- **Clean Design**: Minimalist, professional layout with excellent typography
- **Clear Sections**: About Me, Experience, Projects, and Contact
- **Working Contact Form**: Integrated with Formspree for serverless form handling
- **Results-Focused**: Project descriptions emphasize impact and business value
- **Easy Navigation**: Simple switch to terminal view

#### Tech-Focused View
- **Interactive Terminal**: Fully functional command-line interface
- **Advanced Commands**: Comprehensive set of developer-focused commands
- **Command History**: Arrow key navigation through previous commands
- **Technical Details**: Deep dive into projects, skills, and experience
- **Authentic Experience**: Realistic terminal behavior and output

## 🚀 Available Terminal Commands

- `help` - Show all available commands
- `whoami` - Display detailed developer information
- `projects` - Show projects with technical specifications
- `skills` - Display comprehensive technical skills
- `experience` - Show work experience with details
- `contact` - Contact information and methods
- `coffee` - Buy me a coffee link
- `resume` - Download resume
- `gui` - Switch to HR-friendly view
- `clear` - Clear the terminal
- `history` - Show command history
- `ls` - List available files/commands

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio-main
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Customization

1. **Personal Information**: Update the terminal commands in `src/components/Terminal.tsx`
2. **Contact Form**: Replace `YOUR_FORM_ID` in the contact command with your Formspree form ID
3. **Buy Me a Coffee**: Update the link in the coffee command with your profile
4. **Animation**: Replace `public/animations/origami.json` with your own Lottie animation
5. **Styling**: Modify colors and fonts in `src/app/globals.css`

### Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and animations
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main page component
└── components/
    ├── AnimatedLoader.tsx  # 404 → Animation → Reveal sequence
    └── Terminal.tsx        # Interactive terminal interface

public/
└── animations/
    └── origami.json        # Lottie animation file
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Lottie-web (origami), GSAP (transitions)
- **Form Handling**: Formspree (configurable)
- **Accessibility**: WCAG compliant with reduced motion support
- **Performance**: Optimized for Core Web Vitals

## Performance

- Optimized for Core Web Vitals
- Static generation for fast loading
- Responsive images and lazy loading
- Minimal bundle size

## License

MIT License - feel free to use this template for your own portfolio!

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.