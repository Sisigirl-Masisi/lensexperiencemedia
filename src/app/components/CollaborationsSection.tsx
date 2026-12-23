import React from 'react';
import { Handshake } from 'lucide-react';

const collaborators = [
  { id: 'collab-001', name: 'TM Visuals', category: 'Coporate Headshoots' },
  { id: 'collab-002', name: 'Kganare & Khumalo Inc Attorneys', category: 'Corporate Headshots' },
  { id: 'collab-003', name: 'Kganare & Khumalo Inc Attorneys ', category: 'Talk Fun Walk' },
  { id: 'collab-004', name: '16V Photography', category: 'Weddings & Studio Sessions' },
  { id: 'collab-005', name: 'Kefilwe Ditse', category: 'Weddings & Studio Sessions' },
  { id: 'collab-006', name: 'Kgothatso Bogatsu Photography', category: 'Weddings & Studio Sessions' },
  { id: 'collab-007', name: 'Mr M Photography', category: 'Weddings & Studio Sessions' },
];

export default function CollaborationsSection() {
  return (
    <section className="section-padding bg-card border-t border-border">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-xs font-600 tracking-widest uppercase text-gold mb-3">
            Our Network
          </p>
          <h2 className="text-2xl xl:text-3xl font-800 text-foreground">
            Trusted Collaborators &{' '}
            <span className="text-gradient-gold">Partners</span>
          </h2>
          <p className="text-sm text-muted-foreground mt-3 max-w-xl mx-auto">
            We work alongside South Africa&apos;s finest wedding and event professionals to deliver seamless, world-class experiences.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {collaborators?.map((collab) => (
            <div
              key={collab?.id}
              className="group flex flex-col items-center gap-3 p-4 rounded-xl border border-border bg-background hover:border-gold/30 hover:bg-primary/5 transition-all duration-300 cursor-pointer text-center"
            >
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Handshake size={16} className="text-muted-foreground group-hover:text-gold transition-colors" />
              </div>
              <div>
                <p className="text-xs font-600 text-foreground leading-snug">{collab?.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{collab?.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}