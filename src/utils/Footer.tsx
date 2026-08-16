export default function Footer() {
  return (
    <footer className="bg-[rgb(230 138 57)] py-12 px-6 mt-12">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 text-white">
        
        <div>
           <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl font-serif font-bold">e-Vidhayak</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-16">
           <div className="flex flex-col gap-3">
             <h4 className="font-bold mb-2 uppercase text-sm opacity-80">Download the App</h4>
             <a href="#" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
               <div className="w-5 h-5 bg-white rounded-full opacity-50" /> App Store
             </a>
             <a href="#" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
               <div className="w-5 h-5 bg-white rounded-sm opacity-50" /> Google Play
             </a>
           </div>
           
           <div className="flex flex-col gap-3">
             <h4 className="font-bold mb-2 uppercase text-sm opacity-80">Navigation</h4>
             <a href="#" className="hover:opacity-80 transition-opacity text-sm">HOME</a>
             <a href="#" className="hover:opacity-80 transition-opacity text-sm">CONNECT</a>
             <a href="#" className="hover:opacity-80 transition-opacity text-sm">DEVELOPMENT</a>
             <a href="#" className="hover:opacity-80 transition-opacity text-sm">e-SERVICE</a>
           </div>

           <div className="flex flex-col gap-3">
             <h4 className="font-bold mb-2 uppercase text-sm opacity-80">About</h4>
             <a href="#" className="hover:opacity-80 transition-opacity text-sm">ABOUT</a>
             <a href="#" className="hover:opacity-80 transition-opacity text-sm">PRIVACY POLICY</a>
             <a href="#" className="hover:opacity-80 transition-opacity text-sm">TERMS & CONDITIONS</a>
           </div>
        </div>
      </div>
    </footer>
  );
}
