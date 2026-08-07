import adminRepository from '../repositories/adminRepository.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

class AuthService {
  async login(email, password) {
    const admin = await adminRepository.findByEmail(email);
    if (!admin) {
      throw new Error('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      throw new Error('Invalid email or password');
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET || 'lspp_jwt_secret_key_2026',
      { expiresIn: '30d' }
    );

    return {
      token,
      admin: {
        id: admin._id,
        email: admin.email,
      },
    };
  }

  async seedAdmin() {
    const email = process.env.ADMIN_EMAIL || 'admin@lspp.com';
    const password = process.env.ADMIN_PASSWORD || 'admin123';

    try {
      const existingAdmin = await adminRepository.findByEmail(email);
      if (!existingAdmin) {
        console.log('No admin user found. Seeding admin user...');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        await adminRepository.create({
          email,
          password: hashedPassword,
        });
        console.log(`Admin user successfully seeded with email: ${email}`);
      } else {
        console.log('Admin user already exists.');
      }
    } catch (error) {
      console.error('Error seeding admin user:', error.message);
    }
  }
}

export default new AuthService();
