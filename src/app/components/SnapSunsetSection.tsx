// 'use client';

// import React from 'react';
// import Link from 'next/link';
// import { Sun, Calendar, MapPin, Ticket, ArrowRight, Clock } from 'lucide-react';

// const upcomingEvents = [
//   {
//     id: 'snap-001',
//     date: 'Saturday, 26 July 2026',
//     time: '4:00 PM – 8:00 PM',
//     location: 'Johannesburg, South Africa',
//     status: 'Tickets Available',
//   },
//   {
//     id: 'snap-002',
//     date: 'Saturday, 23 August 2026',
//     time: '4:00 PM – 8:00 PM',
//     location: 'Johannesburg, South Africa',
//     status: 'Coming Soon',
//   },
// ];

// export default function SnapSunsetSection() {
//   return (
//     <section className="section-padding bg-background relative overflow-hidden" id="snap-sunset">
//       {/* Ambient glow */}
//       <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-radial-gold opacity-30 pointer-events-none" />
//       <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 relative z-10">
//         {/* Header */}
//         <div className="max-w-3xl mb-14">
//           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/5 text-xs font-600 tracking-widest uppercase text-gold mb-5">
//             <Sun size={12} />
//             Featured Event
//           </div>
//           <h2 className="text-3xl xl:text-4xl font-800 text-foreground mb-5 leading-tight">
//             Snap Sunset{' '}
//             <span className="text-gradient-gold">Picnic</span>
//           </h2>
//           <div className="space-y-4 max-w-2xl">
//           <p className="text-sm text-muted-foreground leading-relaxed">
//               Snap Sunset Klerksdorp is an intimate premium outdoor, lifestyle and social experience
//               designed to gather young professionals, families, creatives, entrepreneurs and local
//               community in a vibrant environment filled with entertainment, networking, food, music and
//               memorable experience collaborated with Lens Experience Media.
//            </p>
//      <p className="text-sm text-muted-foreground leading-relaxed">
//           This is more than a social gathering, it is a platform that promotes community, local
//           businesses, lifestyle, culture and positive social engagements in a safe and visible
//           appealing setting.
//     </p>
//         </div>
//         </div>

//         {/* Two-column layout */}
//         <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
//           {/* Left: Event details */}
//           <div className="lg:col-span-3 space-y-6">
//             {/* What to expect */}
//             <div className="p-6 rounded-xl border border-border bg-card">
//               <h3 className="text-sm font-700 text-foreground mb-4 tracking-wide uppercase">
//                 What to Expect
//               </h3>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 {[
//                   { label: 'Golden-hour portraits in stunning outdoor settings' },
//                   { label: 'Relaxed picnic atmosphere with curated music' },
//                   { label: 'Professional photography by Lens Experience Media' },
//                   { label: 'A community of creatives and photography lovers' },
//                   { label: 'Edited digital gallery delivered after the event' },
//                   { label: 'Memories that last a lifetime' },
//                 ]?.map((item, i) => (
//                   <div key={`expect-${i}`} className="flex items-start gap-2.5">
//                     <span className="mt-1 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
//                     <p className="text-xs text-muted-foreground leading-relaxed">{item?.label}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Tickets CTA */}
//             <div className="p-6 rounded-xl border border-gold/25 bg-gradient-to-br from-gold/8 to-transparent">
//               <div className="flex items-start gap-4">
//                 <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center flex-shrink-0">
//                   <Ticket size={18} className="text-gold" />
//                 </div>
//                 <div className="flex-1">
//                   <h3 className="text-sm font-700 text-foreground mb-1">
//                     Feel like going to Snap Sunset?
//                   </h3>
//                   <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
//                     Tickets are sold through Webtickets — secure your spot before they sell out!
//                   </p>
//                   <Link
//                     href="https://www.webtickets.co.za/v2/event.aspx?itemid=1597832764"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-primary-foreground text-sm font-600 rounded tracking-wide hover:bg-gold-light transition-colors duration-200 shadow-gold-sm"
//                   >
//                     <Ticket size={14} />
//                     Get Tickets on Webtickets
//                     <ArrowRight size={14} />
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right: Upcoming events */}
//           <div className="lg:col-span-2 space-y-4">
//             <h3 className="text-xs font-600 tracking-widest uppercase text-gold mb-5">
//               Upcoming Events
//             </h3>
//             {upcomingEvents?.map((event) => (
//               <div
//                 key={event?.id}
//                 className="p-5 rounded-xl border border-border bg-card card-hover"
//               >
//                 <div className="flex items-start justify-between gap-3 mb-4">
//                   <span
//                     className={`px-2.5 py-1 rounded text-xs font-600 ${
//                       event?.status === 'Tickets Available' ?'bg-gold/15 text-gold' :'bg-muted text-muted-foreground'
//                     }`}
//                   >
//                     {event?.status}
//                   </span>
//                 </div>
//                 <div className="space-y-2.5">
//                   <div className="flex items-center gap-2.5 text-xs text-foreground">
//                     <Calendar size={13} className="text-gold flex-shrink-0" />
//                     <span className="font-600">{event?.date}</span>
//                   </div>
//                   <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
//                     <Clock size={13} className="text-gold flex-shrink-0" />
//                     <span>{event?.time}</span>
//                   </div>
//                   <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
//                     <MapPin size={13} className="text-gold flex-shrink-0" />
//                     <span>{event?.location}</span>
//                   </div>
//                 </div>
//                 {event?.status === 'Tickets Available' && (
//                   <Link
//                     href="https://www.webtickets.co.za/v2/event.aspx?itemid=1597832764"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="mt-4 inline-flex items-center gap-1.5 text-xs font-600 text-gold hover:text-gold-light transition-colors group"
//                   >
//                     Book your spot
//                     <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-200" />
//                   </Link>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
