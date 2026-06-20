import React from 'react';
import { Github, Instagram, Youtube, Send, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
    // Determine if this is the login page variant

    // Conditional classes based on variant
    const footerClasses = false
        ? "w-full text-[#8C8473] py-4 mt-6"  // Lighter, more compact footer for login
        : "w-full bg-[#14120F] text-[#8C8473] py-10 mt-auto border-t border-[#8C8473]/15"; // Archive styling

    return (
        <footer className={footerClasses}>
            <div className={`${true ? 'max-w-md' : 'max-w-6xl'} mx-auto px-4`}>
                <div className={`flex flex-col ${true ? 'items-center' : 'md:flex-row items-center justify-between'} gap-${true ? '3' : '6'}`}>
                    <div className="text-center md:text-left space-y-2 font-mono text-xs tracking-wide">
                        <div className="flex items-center justify-center md:justify-start gap-2">
                        </div>
                    </div>

                    {/* Social links - show all icons on all pages */}
                    <div className="flex flex-wrap items-center justify-center gap-5">
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
