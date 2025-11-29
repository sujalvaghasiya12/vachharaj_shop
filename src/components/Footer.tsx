import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-2">Vachhraj</h3>
          <p className="text-white/80 mb-4">
            Owned by Darshit Patel
          </p>
          <p className="text-white/80 mb-4">
            <b>Address</b>: Shop no-9, Saiamro, Part-1,<br></br> Near Brts Busstop, Cosad, Surat
          </p>

          <div className="mt-4 pt-4 border-t border-white/20">
            <p className="text-sm text-white/60">
              © {currentYear} Vachhraj. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
