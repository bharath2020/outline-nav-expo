export type Message = {
  id: string;
  sender: string;
  subject: string;
  time: string;
  body: string;
};

/** Mock data, newest first. */
export const messages: Message[] = [
  {
    id: 'venue',
    sender: 'Priya Raman',
    subject: 'Venue for the offsite',
    time: '9:41',
    body: 'The lake house is free on both days. It has one large room and three small ones, and the kitchen is ours until ten.\n\nShall I book it? They hold it for us until Friday.',
  },
  {
    id: 'invoice',
    sender: 'Northside Print',
    subject: 'Your invoice for March',
    time: '8:15',
    body: 'Thank you for your order. The invoice for 200 posters is ready, and payment is due in 30 days.\n\nThe posters leave our shop on Monday.',
  },
  {
    id: 'photos',
    sender: 'Tomás Oliveira',
    subject: 'Photos from Saturday',
    time: 'Yesterday',
    body: 'I sorted them by hour, so the start of the hike comes first. The ones from the ridge are my favourites.\n\nTell me which ones you want in full size.',
  },
  {
    id: 'reading',
    sender: 'Book Club',
    subject: 'Next month: short stories',
    time: 'Yesterday',
    body: 'Four stories this time, about 90 pages in all. We meet on the second Thursday, at the usual table.\n\nBring one sentence that you liked.',
  },
  {
    id: 'bike',
    sender: 'Wheelhouse Repairs',
    subject: 'Your bike is ready',
    time: 'Tuesday',
    body: 'We replaced the chain and both brake pads, and trued the rear wheel.\n\nYou can collect it any day before six.',
  },
];
