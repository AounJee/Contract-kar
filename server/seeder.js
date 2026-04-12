import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import User from './models/User.js';
import Job from './models/Job.js';
import Service from './models/Service.js';
import Review from './models/Review.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clean existing data
    await User.deleteMany();
    await Job.deleteMany();
    await Service.deleteMany();
    await Review.deleteMany();
    console.log('🗑️  Cleared existing data');

    // ======= USERS =======
    const users = await User.create([
      {
        fullName: 'Ahmed Ali',
        email: 'ahmed@example.com',
        phone: '0300-1234567',
        password: 'password123',
        role: 'client',
        city: 'Lahore',
        isVerified: true,
      },
      {
        fullName: 'Fatima Khan',
        email: 'fatima@example.com',
        phone: '0321-9876543',
        password: 'password123',
        role: 'client',
        city: 'Karachi',
        isVerified: true,
      },
      {
        fullName: 'Ahmed Riaz',
        email: 'ariaz@example.com',
        phone: '0312-5551234',
        password: 'password123',
        role: 'worker',
        city: 'Lahore',
        cnic: '35201-1234567-1',
        isVerified: true,
      },
      {
        fullName: 'Usman Ghani',
        email: 'usman@example.com',
        phone: '0333-4445556',
        password: 'password123',
        role: 'worker',
        city: 'Lahore',
        cnic: '35202-7654321-3',
        isVerified: true,
      },
      {
        fullName: 'Zahid Khan',
        email: 'zahid@example.com',
        phone: '0345-1112223',
        password: 'password123',
        role: 'worker',
        city: 'Islamabad',
        cnic: '61101-9876543-5',
        isVerified: false,
      },
      {
        fullName: 'Admin User',
        email: 'admin@contractkar.pk',
        phone: '0300-0000000',
        password: 'admin123',
        role: 'admin',
        city: 'Lahore',
        isVerified: true,
      },
    ]);
    console.log(`👤 Created ${users.length} users`);

    const [ahmed, fatima, riaz, usman, zahid, admin] = users;

    // ======= SERVICES =======
    const services = await Service.create([
      {
        user: riaz._id,
        fullName: 'Ahmed Riaz',
        cnic: '35201-1234567-1',
        phone: '0312-5551234',
        whatsapp: '0312-5551234',
        email: 'ariaz@example.com',
        serviceTitle: 'Master Electrician — Residential & Commercial',
        category: 'Electrical Work',
        subcategory: 'Electrical',
        description: 'Expert electrician with 8+ years of experience. Specializing in switch and socket installation, complete house wiring, UPS/inverter setup, and electrical fault detection. I ensure safe, clean, and reliable work every time.',
        experience: '5_10',
        tools: 'Own multimeter, drill machine, complete wiring toolkit',
        certifications: 'TEVTA Certified Electrician',
        basePrice: 1200,
        priceType: 'hourly',
        availability: 'full_time',
        workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        city: 'Lahore',
        areas: 'Gulberg, DHA, Model Town, Johar Town, Bahria Town',
        languages: ['Urdu', 'Punjabi', 'English'],
        travelWilling: true,
        jobsCompleted: 245,
        avgTurnaround: 'same_day',
        skillLevel: 'expert',
        isVerified: true,
        averageRating: 4.9,
        totalReviews: 127,
      },
      {
        user: usman._id,
        fullName: 'Usman Ghani',
        cnic: '35202-7654321-3',
        phone: '0333-4445556',
        whatsapp: '0333-4445556',
        email: 'usman@example.com',
        serviceTitle: 'Premium Carpentry & Wood Work',
        category: 'Carpentry',
        description: 'Skilled carpenter specializing in custom furniture, kitchen cabinets, wardrobes, and wood polishing. I bring precision craftsmanship to every project with quality materials and timely delivery.',
        experience: '5_10',
        tools: 'Full woodworking shop, power tools, hand tools',
        certifications: 'Apprenticeship under Master Carpenter',
        basePrice: 1500,
        priceType: 'fixed',
        availability: 'full_time',
        workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        city: 'Lahore',
        areas: 'DHA, Cantt, Gulberg, Garden Town',
        languages: ['Urdu', 'Punjabi'],
        travelWilling: true,
        jobsCompleted: 156,
        avgTurnaround: '3_5_days',
        skillLevel: 'expert',
        isVerified: true,
        averageRating: 4.8,
        totalReviews: 89,
      },
      {
        user: zahid._id,
        fullName: 'Zahid Khan',
        cnic: '61101-9876543-5',
        phone: '0345-1112223',
        whatsapp: '0345-1112223',
        email: 'zahid@example.com',
        serviceTitle: 'Professional House Painting & Wall Decor',
        category: 'Painting & Decor',
        subcategory: 'Painting',
        description: 'Professional painter with expertise in interior and exterior painting, wall putty, texture work, and POP false ceilings. Clean, neat, and detailed work guaranteed.',
        experience: '3_5',
        tools: 'Complete painting kit, spray gun, scaffolding',
        basePrice: 800,
        priceType: 'hourly',
        availability: 'full_time',
        workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        city: 'Islamabad',
        areas: 'F-sector, G-sector, I-sector, Bahria Town Islamabad',
        languages: ['Urdu', 'Pashto'],
        travelWilling: false,
        jobsCompleted: 78,
        avgTurnaround: '1_2_days',
        skillLevel: 'intermediate',
        isVerified: false,
        averageRating: 4.7,
        totalReviews: 64,
      },
    ]);
    console.log(`🔧 Created ${services.length} services`);

    // ======= JOBS =======
    const jobs = await Job.create([
      {
        title: 'Fix leaking pipe in kitchen',
        category: 'Plumbing',
        location: 'Lahore, Gulberg III',
        description: 'The kitchen sink pipe has been leaking for 2 days. Water is dripping from the joint below the sink. Need an experienced plumber to fix it properly. The pipe is behind the dishwasher so access is a bit tight.',
        urgency: 'urgent',
        dateNeeded: new Date('2026-04-15'),
        timePreference: 'morning',
        budgetType: 'fixed',
        budgetAmount: 3000,
        experienceLevel: 'intermediate',
        materialsProvided: 'no',
        specialInstructions: 'Please park outside the gate. Ring doorbell on arrival.',
        contactName: 'Ahmed Ali',
        contactPhone: '0300-1234567',
        contactWhatsApp: '0300-1234567',
        postedBy: ahmed._id,
        status: 'open',
      },
      {
        title: 'Complete house interior painting — 3 bedrooms',
        category: 'Painting & Decor',
        location: 'Karachi, DHA Phase 5',
        description: 'Need full interior painting for 3 bedrooms, 1 lounge, and 2 bathrooms. Walls need putty work before paint. Looking for Nippon or Berger paint. Total area approximately 2500 sq ft.',
        urgency: 'normal',
        dateNeeded: new Date('2026-04-25'),
        timePreference: 'morning',
        budgetType: 'range',
        budgetAmount: 50000,
        budgetMax: 80000,
        experienceLevel: 'expert',
        materialsProvided: 'no',
        specialInstructions: 'Female household only. Please bring a female helper if needed.',
        contactName: 'Fatima Khan',
        contactPhone: '0321-9876543',
        postedBy: fatima._id,
        status: 'open',
      },
      {
        title: 'Install 2 split ACs — 1.5 ton each',
        category: 'AC & Refrigeration',
        location: 'Lahore, Bahria Town',
        description: 'Need to install 2 new Haier split ACs (1.5 ton each) in the master bedroom and lounge. ACs already purchased. Need proper copper piping and drainage setup.',
        urgency: 'normal',
        dateNeeded: new Date('2026-04-20'),
        timePreference: 'afternoon',
        budgetType: 'fixed',
        budgetAmount: 12000,
        experienceLevel: 'expert',
        materialsProvided: 'yes',
        specialInstructions: 'Copper piping and brackets should be provided by the worker. AC units are already here.',
        contactName: 'Ahmed Ali',
        contactPhone: '0300-1234567',
        contactWhatsApp: '0300-1234567',
        postedBy: ahmed._id,
        status: 'open',
      },
      {
        title: 'Custom wardrobe for bedroom — walnut finish',
        category: 'Carpentry',
        location: 'Lahore, DHA Phase 6',
        description: 'Looking for a skilled carpenter to build a custom built-in wardrobe. Dimensions: 8ft wide x 9ft tall x 2ft deep. Need walnut lamination, internal shelving, hanging rods, and mirror on one door.',
        urgency: 'flexible',
        dateNeeded: new Date('2026-05-10'),
        timePreference: 'anytime',
        budgetType: 'range',
        budgetAmount: 45000,
        budgetMax: 65000,
        experienceLevel: 'expert',
        materialsProvided: 'no',
        contactName: 'Ahmed Ali',
        contactPhone: '0300-1234567',
        postedBy: ahmed._id,
        status: 'open',
      },
    ]);
    console.log(`📋 Created ${jobs.length} jobs`);

    // ======= REVIEWS =======
    const reviews = await Review.create([
      {
        service: services[0]._id,
        reviewer: ahmed._id,
        rating: 5,
        title: 'Excellent work!',
        comment: 'Ahmed Riaz did amazing work rewiring our entire lounge. Very professional, clean, and on time. Highly recommended for any electrical work.',
        wouldRecommend: true,
      },
      {
        service: services[1]._id,
        reviewer: fatima._id,
        rating: 5,
        title: 'Beautiful custom cabinets',
        comment: 'Usman built beautiful kitchen cabinets for our new home. The quality of wood work and finishing is outstanding. Very reasonable pricing too.',
        wouldRecommend: true,
      },
    ]);
    console.log(`⭐ Created ${reviews.length} reviews`);

    console.log('\n✅ Seed data loaded successfully!\n');
    console.log('Test credentials:');
    console.log('  Client:  ahmed@example.com / password123');
    console.log('  Worker:  ariaz@example.com / password123');
    console.log('  Admin:   admin@contractkar.pk / admin123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedData();
