/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'AR' | 'EN';

export interface Wish {
  id: string;
  name: string;
  message: string;
  date: string;
  avatarColor: string;
}

export interface RSVP {
  name: string;
  guestsCount: number;
  timestamp: string;
}

export interface TranslationSet {
  // Navigation / Control
  introQuote: string;
  coupleNames: string;
  location: string;
  
  // Hero
  heroSubtitle: string;
  
  // Countdown
  countdownTitle: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  countdownCompleted: string;
  
  // Romantic Quote
  romanticQuote: string;
  romanticAuthor: string;
  
  // Event Details
  eventTitle: string;
  eventDateLabel: string;
  eventDateValue: string;
  eventTimeLabel: string;
  eventTimeValue: string;
  eventVenueLabel: string;
  eventVenueValue: string;
  
  // Venue Map
  mapTitle: string;
  mapSubtitle: string;
  viewOnMapButton: string;
  
  // RSVP Form
  rsvpTitle: string;
  rsvpSubtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  guestsLabel: string;
  guestOption: string;
  guestsOptionPlural: string;
  submitRsvpButton: string;
  totalGuestsConfirmed: string;
  
  // RSVP Popup
  popupGreeting: string;
  popupMessage1: string;
  popupMessage2: string;
  popupCloseButton: string;
  
  // Wishes
  guestbookTitle: string;
  guestbookSubtitle: string;
  guestbookNameLabel: string;
  guestbookNamePlaceholder: string;
  guestbookMessageLabel: string;
  guestbookMessagePlaceholder: string;
  submitWishButton: string;
  emptyGuestbook: string;
  wishesAccent: string;

  // Footer
  footerGreeting: string;
  footerQuote: string;
}
