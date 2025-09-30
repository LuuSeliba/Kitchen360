export interface Review {
  id: string;
  name: string;
  event: 'Wedding' | 'Corporate Gala' | 'Birthday Party' | 'Family Reunion' | 'Private Dinner';
  text: string;
  images: string[];
}

export const allTestimonials: Review[] = [
  { 
    id: 'jessica-tom-wedding',
    name: 'Jessica & Tom', 
    event: 'Wedding', 
    text: "Kitchen360 made our wedding day absolutely perfect. The food was divine, and the service was flawless. Our guests are still raving about it!",
    images: [
      'https://i.ibb.co/N6mMNQfV/1756542359032.jpg',
      'https://i.ibb.co/QFT8BLb3/1756219632067.jpg',
      'https://i.ibb.co/yBKVZSfb/1756219692149.jpg'
    ]
  },
  { 
    id: 'david-lee-corporate',
    name: 'David Lee', 
    event: 'Corporate Gala', 
    text: "Truly professional from start to finish. The setup was elegant, and the menu was creative and delicious. Highly recommended for any corporate function.",
    images: [
      'https://i.ibb.co/7d2sv6dr/1756219732630.jpg',
      'https://i.ibb.co/0Rzd0tKn/1756219505988.jpg',
      'https://i.ibb.co/S4kGdMsT/1756219580472.jpg'
    ]
  },
  { 
    id: 'maria-rodriguez-birthday',
    name: 'Maria Rodriguez', 
    event: 'Birthday Party', 
    text: "The best catering experience I've ever had. They took care of every detail, allowing me to enjoy the party. The food was simply out of this world.",
    images: [
      'https://i.ibb.co/XxDZcBY9/1756542346587.jpg',
      'https://i.ibb.co/3Y9PdQHL/1756219500672.jpg',
      'https://i.ibb.co/HD2H3HJW/1756219585937.jpg'
    ]
  },
  { 
    id: 'chen-family-reunion',
    name: 'The Chen Family', 
    event: 'Family Reunion', 
    text: "Amazing food that pleased everyone from grandparents to young children. The team was so friendly and professional. It felt like they were part of the family.",
    images: [
      'https://i.ibb.co/DDJnjZgF/1756219653662.jpg',
      'https://i.ibb.co/1Y899KRG/1756219694145.jpg',
      'https://i.ibb.co/6J1zxMps/1756219699709.jpg'
    ]
  },
  { 
    id: 'emily-white-private-dinner',
    name: 'Emily White', 
    event: 'Private Dinner', 
    text: "An unforgettable culinary journey. Each course was a work of art. It was the highlight of our anniversary celebration.",
    images: [
      'https://i.ibb.co/p6YT0PJG/1756542352867.jpg',
      'https://i.ibb.co/TBrFpFxc/1756219624709.jpg',
      'https://i.ibb.co/G4Px0vM0/1756542349177.jpg'
    ]
  },
  { 
    id: 'global-tech-corporate',
    name: 'Global Tech Inc.', 
    event: 'Corporate Gala', 
    text: "Kitchen360 exceeded our expectations. The canapés were a huge hit, and their attention to detail was impeccable. They helped make our launch a success.",
    images: [
      'https://i.ibb.co/3mVNH3Yv/1756219575011.jpg',
      'https://i.ibb.co/0Rzd0tKn/1756219505988.jpg',
      'https://i.ibb.co/7d2sv6dr/1756219732630.jpg'
    ]
  },
  { 
    id: 'sarah-mike-wedding',
    name: 'Sarah & Mike', 
    event: 'Wedding', 
    text: "The team was incredible to work with. They listened to our vision and executed it perfectly. The food was spectacular, and the presentation was beautiful.",
    images: [
        'https://i.ibb.co/QFT8BLb3/1756219632067.jpg',
        'https://i.ibb.co/N6mMNQfV/1756542359032.jpg',
        'https://i.ibb.co/yBKVZSfb/1756219692149.jpg'
    ]
  },
  { 
    id: 'acme-corp-gala',
    name: 'Acme Corp', 
    event: 'Corporate Gala', 
    text: "Our annual gala was a massive success, largely thanks to Kitchen360. The food was exquisite and the service was top-notch. We will definitely be using them again.",
    images: [
      'https://i.ibb.co/S4kGdMsT/1756219580472.jpg',
      'https://i.ibb.co/7d2sv6dr/1756219732630.jpg',
      'https://i.ibb.co/0Rzd0tKn/1756219505988.jpg'
    ]
  },
  { 
    id: 'the-johnsons-birthday',
    name: 'The Johnsons', 
    event: 'Birthday Party', 
    text: "They catered my husband's 40th birthday, and it was a hit! The variety of food was amazing and everything tasted fresh and delicious. So easy to work with!",
    images: [
      'https://i.ibb.co/99DpssJR/1756542354975.jpg',
      'https://i.ibb.co/XxDZcBY9/1756542346587.jpg',
      'https://i.ibb.co/3Y9PdQHL/1756219500672.jpg'
    ]
  },
];
