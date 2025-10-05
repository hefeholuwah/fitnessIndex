const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Studio = require('../models/Studio');
const User = require('../models/User');
const { connectDB } = require('./connection');
const scoringService = require('../services/scoringService');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Studio.deleteMany({});
    await User.deleteMany({});

    console.log('Cleared existing data');

    // Create admin user
    const adminUser = await User.create({
      email: 'admin@fitnessindex.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      isActive: true,
      isVerified: true
    });

    console.log('Created admin user');

    // Create sample studios
    const studios = [
      {
        name: 'PureMotion Fitness',
        description: 'Premium fitness facility with state-of-the-art equipment and expert trainers. Specializing in senior programs and family-friendly fitness.',
        rating: 4.8,
        reviewCount: 128,
        priceRange: '$$$',
        location: {
          lat: 40.7128,
          lng: -74.0060,
          address: '123 Fitness Ave, New York, NY 10001',
          city: 'New York',
          state: 'NY',
          zipCode: '10001'
        },
        hours: 'Mon-Fri: 6am-10pm, Sat-Sun: 8am-8pm',
        phone: '(555) 123-4567',
        amenities: ['Pool', 'Sauna', 'Personal Training', 'Parking', 'Lockers', 'Childcare', 'Certified Trainers', 'Senior Programs', 'Locker Rooms', 'Showers'],
        classes: ['HIIT', 'Yoga', 'Spinning', 'CrossFit', 'Pilates', 'Swimming'],
        images: [
          'https://images.unsplash.com/photo-1534438327276-14e5300c3a48',
          'https://images.unsplash.com/photo-1576678927484-cc907957088c'
        ],
        virtualTourUrl: 'https://www.google.com/maps/embed?pb=!4v1234567890!6m8!1m7!1sCAoSLEFGMVFpcE8=',
        instructors: [
          {
            name: 'Sarah Johnson',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
            specialties: ['HIIT', 'Personal Training'],
            bio: 'Certified personal trainer with 10+ years of experience.',
            certifications: ['NASM-CPT', 'HIIT Specialist'],
            experience: '10+ years'
          },
          {
            name: 'Michael Chen',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
            specialties: ['Yoga', 'Pilates'],
            bio: 'Experienced yoga instructor specializing in vinyasa flow.',
            certifications: ['RYT-500', 'Pilates Instructor'],
            experience: '8+ years'
          }
        ],
        reviews: [
          {
            userId: 'user1',
            userName: 'John D.',
            rating: 5,
            comment: 'Amazing facility with top-notch equipment!',
            createdAt: new Date('2024-02-15T10:00:00Z')
          }
        ],
        website: 'https://puremotionfitness.com',
        affiliateUrl: 'https://puremotionfitness.com/join?ref=fitnessindex',
        socialMedia: {
          instagram: 'https://instagram.com/puremotionfitness',
          facebook: 'https://facebook.com/puremotionfitness',
          twitter: 'https://twitter.com/puremotionfit'
        },
        pricing: {
          monthly: 89,
          annual: 950,
          dropIn: 25,
          personalTraining: 120
        },
        classSchedule: [
          { day: 'Monday', time: '6:00 AM', className: 'HIIT', instructor: 'Sarah Johnson', duration: 45, level: 'Intermediate' },
          { day: 'Monday', time: '7:30 AM', className: 'Yoga', instructor: 'Michael Chen', duration: 60, level: 'All Levels' }
        ],
        isActive: true,
        isVerified: true,
        featured: true
      },
      {
        name: 'Balance Yoga Studio',
        description: 'Boutique studio focused on mindfulness, mobility, and community. With certified instructors and programs for all levels.',
        rating: 4.6,
        reviewCount: 89,
        priceRange: '$$',
        location: {
          lat: 40.7589,
          lng: -73.9851,
          address: '456 Wellness Way, New York, NY 10019',
          city: 'New York',
          state: 'NY',
          zipCode: '10019'
        },
        hours: 'Mon-Sun: 6am-9pm',
        phone: '(555) 234-5678',
        amenities: ['Parking', 'Lockers', 'Personal Training', 'Meditation Room', 'Certified Trainers', 'Wheelchair Access', 'Accessible Parking'],
        classes: ['Yoga', 'Pilates', 'Barre', 'Meditation', 'Breathwork'],
        images: [
          'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b',
          'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b'
        ],
        virtualTourUrl: 'https://www.google.com/maps/embed?pb=!4v1234567891!6m8!1m7!1sCAoSLEFGMVFpcE8=',
        instructors: [
          {
            name: 'Emma Wilson',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
            specialties: ['Yoga', 'Meditation'],
            bio: 'Certified yoga instructor with 8+ years of experience in mindfulness practices.',
            certifications: ['RYT-500', 'Meditation Teacher'],
            experience: '8+ years'
          }
        ],
        reviews: [
          {
            userId: 'user2',
            userName: 'Sarah M.',
            rating: 5,
            comment: 'Perfect for beginners — no judgment, very welcoming atmosphere!',
            createdAt: new Date('2024-02-10T14:30:00Z')
          }
        ],
        website: 'https://balanceyogastudio.com',
        affiliateUrl: 'https://balanceyogastudio.com/membership?ref=fitnessindex',
        socialMedia: {
          instagram: 'https://instagram.com/balanceyogastudio',
          facebook: 'https://facebook.com/balanceyogastudio'
        },
        pricing: {
          monthly: 65,
          annual: 700,
          dropIn: 18,
          personalTraining: 90
        },
        classSchedule: [
          { day: 'Monday', time: '6:30 AM', className: 'Morning Yoga', instructor: 'Emma Wilson', duration: 60, level: 'All Levels' },
          { day: 'Monday', time: '7:30 PM', className: 'Evening Meditation', instructor: 'Emma Wilson', duration: 30, level: 'All Levels' }
        ],
        isActive: true,
        isVerified: true
      },
      {
        name: 'Iron Temple Gym',
        description: 'Serious training facility for athletes and fitness enthusiasts. State-of-the-art equipment and competitive atmosphere.',
        rating: 4.4,
        reviewCount: 156,
        priceRange: '$$',
        location: {
          lat: 40.7505,
          lng: -73.9934,
          address: '789 Strength St, New York, NY 10018',
          city: 'New York',
          state: 'NY',
          zipCode: '10018'
        },
        hours: '24/7',
        phone: '(555) 345-6789',
        amenities: ['24/7 Access', 'Personal Training', 'Parking', 'Lockers', 'Sauna', 'Certified Trainers', 'Locker Rooms', 'Showers'],
        classes: ['CrossFit', 'HIIT', 'Powerlifting', 'Boxing', 'Olympic Lifting'],
        images: [
          'https://images.unsplash.com/photo-1571902943202-507ec2618e8f',
          'https://images.unsplash.com/photo-1534438327276-14e5300c3a48'
        ],
        virtualTourUrl: 'https://www.google.com/maps/embed?pb=!4v1234567892!6m8!1m7!1sCAoSLEFGMVFpcE8=',
        instructors: [
          {
            name: 'Marcus Johnson',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
            specialties: ['CrossFit', 'Powerlifting'],
            bio: 'Former competitive powerlifter with 12+ years of coaching experience.',
            certifications: ['CrossFit Level 2', 'USAW Level 2'],
            experience: '12+ years'
          }
        ],
        reviews: [
          {
            userId: 'user3',
            userName: 'Mike R.',
            rating: 4,
            comment: 'Great equipment and serious training environment. Perfect for athletes.',
            createdAt: new Date('2024-02-08T09:15:00Z')
          }
        ],
        website: 'https://irontemplegym.com',
        affiliateUrl: 'https://irontemplegym.com/join?ref=fitnessindex',
        socialMedia: {
          instagram: 'https://instagram.com/irontemplegym',
          facebook: 'https://facebook.com/irontemplegym',
          twitter: 'https://twitter.com/irontemplegym'
        },
        pricing: {
          monthly: 75,
          annual: 800,
          dropIn: 20,
          personalTraining: 100
        },
        classSchedule: [
          { day: 'Monday', time: '5:00 AM', className: 'CrossFit', instructor: 'Marcus Johnson', duration: 60, level: 'All Levels' },
          { day: 'Monday', time: '6:00 PM', className: 'Powerlifting', instructor: 'Marcus Johnson', duration: 90, level: 'Advanced' }
        ],
        isActive: true,
        isVerified: true
      }
    ];

    // Create studios
    const createdStudios = await Studio.insertMany(studios);
    console.log(`Created ${createdStudios.length} studios`);

    // Calculate scores for all studios
    for (const studio of createdStudios) {
      await scoringService.updateStudioScores(studio._id);
    }

    console.log('Calculated scores for all studios');

    // Create additional test users
    const testUsers = [
      {
        email: 'user1@test.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe',
        role: 'user'
      },
      {
        email: 'user2@test.com',
        password: 'password123',
        firstName: 'Jane',
        lastName: 'Smith',
        role: 'user'
      }
    ];

    await User.insertMany(testUsers);
    console.log('Created test users');

    console.log('Database seeded successfully!');
    console.log('\nAdmin credentials:');
    console.log('Email: admin@fitnessindex.com');
    console.log('Password: admin123');
    console.log('\nTest user credentials:');
    console.log('Email: user1@test.com');
    console.log('Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
