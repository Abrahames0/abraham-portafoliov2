interface FooterProps {
  currentTime: string
}

export const Footer = ({ currentTime }: FooterProps) => {
    const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-xs sm:text-sm font-light opacity-60 text-center md:text-left">
            © {currentYear} Abraham S Espinoza Developer. All rights reserved.
          </div>
          <div className="text-xs sm:text-sm font-mono opacity-60">{currentTime} — Mexico City</div>
        </div>
      </div>
    </footer>
  )
}
