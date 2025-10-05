import React from 'react';
import { FooterLinks } from './FooterLinks';
import { SocialLinks } from './SocialLinks';
import { Newsletter } from './Newsletter';
import { Dumbbell } from 'lucide-react';

export function FooterSection() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand and Newsletter */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <Dumbbell className="w-8 h-8 text-indigo-500 mr-2" />
              <span className="text-2xl font-bold text-white">FitnessIndex</span>
            </div>
            <p className="mb-6 text-gray-400">
              Connecting fitness enthusiasts with their perfect workout spaces.
            </p>
            <Newsletter />
          </div>

          {/* Main Footer Links */}
          <FooterLinks
            title="Company"
            links={[
              { label: 'About Us', href: '/about' },
              { label: 'Careers', href: '/careers' },
              { label: 'Press', href: '/press' },
              { label: 'Blog', href: '/blog' },
              { label: 'Team', href: '/team' }
            ]}
          />

          <FooterLinks
            title="Legal"
            links={[
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Terms of Service', href: '/terms' },
              { label: 'Cookie Policy', href: '/cookies' },
              { label: 'GDPR', href: '/gdpr' },
              { label: 'Accessibility', href: '/accessibility' }
            ]}
          />

          <FooterLinks
            title="Support"
            links={[
              { label: 'Help Center', href: '/help' },
              { label: 'Contact Support', href: '/support' },
              { label: 'FAQ', href: '/faq' }
            ]}
          />

          <FooterLinks
            title="Business"
            links={[
              { label: 'Partnerships', href: '/partners' },
              { label: 'Affiliate Program', href: '/affiliates' },
              { label: 'Advertise', href: '/advertise' },
              { label: 'Suppliers', href: '/suppliers' }
            ]}
          />
        </div>

        <SocialLinks />

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} FitnessIndex. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}