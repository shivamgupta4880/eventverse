"use client";

import { useId } from "react";
import Modal, { ModalBody } from "./Modal";

export type InfoKey = "about" | "contact" | "terms" | "privacy" | "refunds";

/** Short placeholder pages so every footer link leads somewhere. Written as demo copy. */
const PAGES: Record<InfoKey, { title: string; body: React.ReactNode }> = {
  about: {
    title: "About EventVerse",
    body: (
      <>
        <p>EventVerse helps people find gigs, fests, meetups and workshops in their city, and helps organizers sell tickets and run the door from one dashboard.</p>
        <p>This page is a product demo. Events, numbers and testimonials are sample content.</p>
      </>
    ),
  },
  contact: {
    title: "Contact",
    body: (
      <>
        <p>
          <strong className="text-white">Buyers:</strong> help@eventverse.example
        </p>
        <p>
          <strong className="text-white">Organizers:</strong> partners@eventverse.example
        </p>
        <p>
          <strong className="text-white">Hours:</strong> 10 AM – 8 PM IST, Monday to Saturday
        </p>
        <p className="text-white/50">Demo contact details: these addresses aren&apos;t monitored.</p>
      </>
    ),
  },
  terms: {
    title: "Terms of use",
    body: (
      <>
        <p>Tickets are issued by the organizer of each event. EventVerse sells them on the organizer&apos;s behalf and handles payment and delivery.</p>
        <p>One QR code admits the number of people shown on it, once. Resale above face value is not allowed.</p>
        <p className="text-white/50">Illustrative summary for the demo, not legal terms.</p>
      </>
    ),
  },
  privacy: {
    title: "Privacy",
    body: (
      <>
        <p>We collect what we need to deliver your ticket: name, email or phone, and the booking itself. Payment details are handled by the payment partner and never stored by us.</p>
        <p>In this demo nothing leaves your browser. Booked tickets are saved in your browser&apos;s local storage and you can clear them any time.</p>
      </>
    ),
  },
  refunds: {
    title: "Refund policy",
    body: (
      <>
        <p>
          <strong className="text-white">Cancelled events:</strong> automatic full refund to the original payment method within 5–7 working days.
        </p>
        <p>
          <strong className="text-white">Postponed events:</strong> your ticket is valid for the new date, or ask for a full refund within 7 days of the announcement.
        </p>
        <p>
          <strong className="text-white">Change of plans:</strong> each event lists its own window; most allow refunds up to 48 hours before doors open.
        </p>
      </>
    ),
  },
};

export default function InfoModal({ which, onClose }: { which: InfoKey | null; onClose: () => void }) {
  const titleId = useId();
  const page = which ? PAGES[which] : null;
  return (
    <Modal open={!!page} onClose={onClose} labelledBy={titleId}>
      {page && (
        <ModalBody>
          <p className="eyebrow mb-2">EventVerse</p>
          <h2 id={titleId} className="pr-10 font-display text-[28px] font-bold text-white">
            {page.title}
          </h2>
          <div className="mt-4 space-y-3 text-base leading-relaxed text-white/75">{page.body}</div>
        </ModalBody>
      )}
    </Modal>
  );
}
