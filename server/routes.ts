import type { Express } from "express";
import { createServer, type Server } from "http";
import fs from "fs";
import path from "path";
import session from "express-session";
import multer from "multer";
import { getStorage } from "./storage";
import * as UserStorage from "./user-storage";
import * as CartStorage from "./cart-storage";
import * as WishlistStorage from "./wishlist-storage";
import * as AddressStorage from "./address-storage";
import { registerAdminRoutes } from "./admin-routes";

// Contact Inquiry submission route moved inside registerRoutes

// MySQL API routes are now integrated into main routes file
import {
  insertProductSchema,
  insertCategorySchema,
  insertCartItemSchema,
  insertWishlistItemSchema,
  insertOrderSchema,
  insertOrderItemSchema,
  insertContactInquirySchema,
  insertUserSchema,
  insertProductReviewSchema,
  insertSubcategorySchema,
  insertProductQuestionSchema,
  insertUserAddressSchema
} from "@shared/schema";
import { z } from "zod";
import crypto from "crypto";
// Remove direct database imports - using storage interface only
// import { db } from "./db";
// import { users } from "@shared/schema";
// import { eq } from "drizzle-orm";
// import { auth } from "express-openid-connect"; // Using client-side Auth0 instead

// Email sending using SMTP directly in Node.js
import nodemailer from 'nodemailer';

// SMS service for order notifications
import { sendOrderConfirmationSms, sendSMS } from './sms-service';

// Email service - Node.js based email notifications
import { sendOrderSuccessEmail, sendOrderCancellationEmail, logEmailActivity } from './email-service';

// Function to create SMTP transporter
function createEmailTransporter() {
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USERNAME,
      pass: process.env.SMTP_PASSWORD,
    },
  });
}

// Function to generate order confirmation email templates
function generateOrderEmailTemplates(orderData: any) {

  // 📩 Subject Lines (Updated + Cosmetics Brand Tone)
  const userEmailSubject = `💖 Order Confirmed - Liminara Cosmetics - #${orderData.orderId}`;
  const adminEmailSubject = `🛍 New Order Placed | #${orderData.orderId} | Total ₹${orderData.total} | Liminara Cosmetics`;

  // 🧾 Product List Items Rendering
  const itemsHtml = orderData.orderItems?.map((item: any) => `
    <div style="padding:10px;border-bottom:1px solid #eee;">
      <strong>${item.productName}</strong><br>
      Qty: ${item.quantity} | Price: ₹${item.price} | Subtotal: <b>₹${item.quantity * item.price}</b>
    </div>
  `).join('') || '';

  // 💌 USER EMAIL BODY
  const userEmailBody = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body{font-family:'Segoe UI',Arial,sans-serif;background:#ffffff;margin:0;padding:0;color:#3d3d3d;}
  .wrapper{max-width:620px;margin:auto;background:#fafafa;border-radius:10px;overflow:hidden;}
  .header{background:linear-gradient(120deg,#ec4899,#d946ef);color:#fff;text-align:center;padding:35px 20px;}
  .header h1{margin:0;font-size:32px;letter-spacing:1px;}
  .header p{margin-top:8px;font-size:15px;opacity:.9;}

  .section{background:#fff;padding:28px;margin:18px;border-radius:10px;box-shadow:0 2px 7px rgba(0,0,0,.05);}
  h3{margin-bottom:10px;color:#d946ef;}

  .order-box{background:#fff0f9;padding:18px;border-radius:8px;border-left:4px solid #d946ef;margin-top:15px;}
  .items{background:#f8f8f8;padding:15px;margin-top:20px;border-radius:10px;}

  .total-amount{background:#d946ef;color:white;padding:14px;margin-top:18px;text-align:center;
                border-radius:8px;font-size:20px;font-weight:bold;letter-spacing:.5px;}

  .footer{text-align:center;padding:20px 10px;color:#888;font-size:13px;margin-bottom:10px;}
</style>
</head>

<body>
<div class="wrapper">

  <div class="header">
    <h1>LIMINARA COSMETICS</h1>
    <p>Glow begins with care ✨</p>
  </div>

  <div class="section">
      <h3>Hello ${orderData.customerName} 🌸</h3>
      <p>Your order has been <b>successfully confirmed!</b></p>

      <div class="order-box">
        <p><b>Order ID:</b> #${orderData.orderId}</p>
        <p><b>Payment Status:</b> ${orderData.paymentStatus} ✔️</p>
      </div>

      <div class="items">
        <h4>🛍 Products Ordered</h4>
        ${itemsHtml}
      </div>

      <div class="total-amount">Total Paid: ₹${orderData.total}</div>

      <p>Thank you for shopping with <b>Liminara Skin-Care Essentials</b> 💗<br>
      Your glow journey starts now! ✨</p>
  </div>

  <div class="footer">© 2025 Liminara Cosmetics • Beauty crafted with Love 💞</div>

</div>
</body>
</html>`;


  // 🏷 ADMIN EMAIL BODY
  const adminEmailBody = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body{font-family:Arial,sans-serif;background:#fcf7ff;margin:0;padding:0;}
  .container{max-width:620px;margin:auto;background:#ffffff;padding:25px;border-radius:10px;
             box-shadow:0 3px 8px rgba(0,0,0,.05);}

  .header{text-align:center;padding:22px;background:#d946ef;color:white;border-radius:10px 10px 0 0;}
  .info-box{background:#fff5fd;padding:18px;border-left:4px solid #ec4899;margin-top:18px;border-radius:6px;}
  .items-list{background:#fafafa;padding:15px;border-radius:10px;margin-top:15px;}
</style>
</head>

<body>
<div class="container">

  <div class="header">
    <h2>📢 New Order Received — Liminara Cosmetics</h2>
  </div>

  <div class="info-box">
    <p><b>Order ID:</b> #${orderData.orderId}</p>
    <p><b>Customer:</b> ${orderData.customerName} (${orderData.customerEmail})</p>
    <p><b>Total Amount:</b> ₹${orderData.total}</p>
    <p><b>Payment:</b> ${orderData.paymentStatus}</p>
  </div>

  <h3>🧾 Products Ordered</h3>
  <div class="items-list">
    ${itemsHtml}
  </div>

</div>
</body>
</html>`;


  return {
    userEmail: { subject: userEmailSubject, body: userEmailBody },
    adminEmail: { subject: adminEmailSubject, body: adminEmailBody }
  };
}


// Function to send order confirmation emails
async function sendOrderConfirmationEmail(orderData: any) {
  try {
    if (!process.env.SMTP_USERNAME || !process.env.SMTP_PASSWORD) {
      throw new Error('SMTP credentials not configured');
    }

    const transporter = createEmailTransporter();
    const templates = generateOrderEmailTemplates(orderData);

    // Send user email
    const userEmailResult = await transporter.sendMail({
      from: `"Liminara Cosmetics" <${process.env.SMTP_USERNAME}>`,
      to: orderData.customerEmail,
      subject: templates.userEmail.subject,
      html: templates.userEmail.body,
    });

    // Send admin email
    const adminEmailResult = await transporter.sendMail({
      from: `"Liminara Cosmetics" <${process.env.SMTP_USERNAME}>`,
      to: 'ganeshkale030303@gmail.com', // Admin email
      subject: templates.adminEmail.subject,
      html: templates.adminEmail.body,
    });

    console.log('📧 User email sent:', userEmailResult.messageId);
    console.log('📧 Admin email sent:', adminEmailResult.messageId);

    return {
      success: true,
      userEmailId: userEmailResult.messageId,
      adminEmailId: adminEmailResult.messageId
    };
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    throw error;
  }
}


// WhatsApp ordering - payments handled via WhatsApp
const WHATSAPP_NUMBER = "918983282625";

// Image similarity matching function (returns featured products as fallback)
async function findSimilarProductsByImage(imageBuffer: Buffer) {
  try {
    // Simple heuristic: use image buffer size as a proxy for complexity
    const width = 1;
    const height = 1;

    // Get all products and categories from storage
    const allProducts = await (await getStorage()).getProducts({});
    const allCategories = await (await getStorage()).getCategories();

    // Create a category lookup map
    const categoryMap = new Map();
    allCategories.forEach(cat => {
      categoryMap.set(cat.id, cat.name);
    });

    // For now, implement a simple similarity algorithm based on:
    // 1. Product categories (furniture types are visually similar)
    // 2. Random selection with weighted preferences
    // 3. Featured products get higher priority

    // Simulate AI-based categorization based on image properties
    let detectedCategory = '';
    const aspectRatio = width && height ? width / height : 1;

    // Enhanced heuristic based on image properties and available categories
    const availableCategories = allCategories.map(cat => cat.name);
    console.log('Available categories:', availableCategories);

    if (aspectRatio > 1.5) {
      // Wide images likely to be sofas, dining tables
      const wideCategories = availableCategories.filter(cat =>
        cat.toLowerCase().includes('sofa') ||
        cat.toLowerCase().includes('dining') ||
        cat.toLowerCase().includes('table')
      );
      detectedCategory = wideCategories.length > 0 ?
        wideCategories[Math.floor(Math.random() * wideCategories.length)] :
        availableCategories[0];
    } else if (aspectRatio < 0.8) {
      // Tall images likely to be wardrobes, chairs
      const tallCategories = availableCategories.filter(cat =>
        cat.toLowerCase().includes('wardrobe') ||
        cat.toLowerCase().includes('chair') ||
        cat.toLowerCase().includes('cabinet')
      );
      detectedCategory = tallCategories.length > 0 ?
        tallCategories[Math.floor(Math.random() * tallCategories.length)] :
        availableCategories[0];
    } else {
      // Square-ish images could be any furniture - try all categories
      detectedCategory = availableCategories[Math.floor(Math.random() * availableCategories.length)];
    }

    console.log(`Detected furniture category: ${detectedCategory} (aspect ratio: ${aspectRatio.toFixed(2)})`);

    // Filter products by detected category or similar categories
    let exactMatches = allProducts.filter(product => {
      const productCategoryName = categoryMap.get(product.categoryId);
      return productCategoryName === detectedCategory;
    });

    let partialMatches = allProducts.filter(product => {
      const productCategoryName = categoryMap.get(product.categoryId);
      return productCategoryName && detectedCategory && (
        productCategoryName.toLowerCase().includes(detectedCategory.toLowerCase()) ||
        detectedCategory.toLowerCase().includes(productCategoryName.toLowerCase())
      );
    });

    let featuredProducts = allProducts.filter(p => p.featured);

    // Combine results: exact matches first, then partial matches, then featured products
    let similarProducts = [
      ...exactMatches,
      ...partialMatches.filter(p => !exactMatches.find(ep => ep.id === p.id)),
      ...featuredProducts.filter(p => !exactMatches.find(ep => ep.id === p.id) && !partialMatches.find(pm => pm.id === p.id))
    ];

    // If still no matches, return a diverse selection of all products
    if (similarProducts.length === 0) {
      console.log('No category matches found, returning diverse selection');
      similarProducts = allProducts.slice(0, 8);
    }

    console.log(`Found ${exactMatches.length} exact matches, ${partialMatches.length} partial matches, ${featuredProducts.length} featured products`);
    console.log('Category map:', Array.from(categoryMap.entries()));
    console.log('Products with categories:', allProducts.slice(0, 3).map(p => ({ id: p.id, name: p.name, categoryId: p.categoryId, categoryName: categoryMap.get(p.categoryId) })));

    // Sort by relevance (featured first, then by category match, then randomize)
    similarProducts.sort((a, b) => {
      // Featured products get highest priority
      if (a.featured !== b.featured) {
        return b.featured ? 1 : -1;
      }

      // Then prioritize exact category matches
      const aCategoryName = categoryMap.get(a.categoryId);
      const bCategoryName = categoryMap.get(b.categoryId);
      const aExactMatch = aCategoryName === detectedCategory;
      const bExactMatch = bCategoryName === detectedCategory;

      if (aExactMatch !== bExactMatch) {
        return bExactMatch ? 1 : -1;
      }

      // Random shuffle for similar products
      return Math.random() - 0.5;
    });

    // Return top 6-8 similar products
    return similarProducts.slice(0, 8);

  } catch (error) {
    console.error('Error in image similarity analysis:', error);
    // Fallback: return featured products
    return await (await getStorage()).getFeaturedProducts();
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Use session middleware for client-side Auth0 integration
  app.use(session({
    secret: process.env.SESSION_SECRET || 'fallback-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000
    }
  }));

  console.log('Using client-side Auth0 authentication');

  // Configure multer for image uploads
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (req, file, cb) => {
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(new Error('Only image files are allowed'));
      }
    },
  });

  // Client-side Auth0 handles authentication - no server routes needed

  // Contact Inquiry submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const inquiry = await (await getStorage()).createContactInquiry({
        firstName: name.split(' ')[0] || "Guest",
        lastName: name.split(' ').slice(1).join(' ') || "User",
        email,
        inquiryType: subject || "No Subject",
        message,
        status: "new",
      });

      res.status(201).json({ success: true, message: "Inquiry sent successfully" });
    } catch (error) {
      console.error("Contact inquiry error:", error);
      res.status(500).json({ message: "Failed to submit inquiry" });
    }
  });

  // Logout route
  app.get('/logout', (req, res) => {
    (req as any).session = null;
    res.redirect('/');
  });

  // API logout endpoint for proper session clearing
  app.post('/api/auth/logout', (req, res) => {
    try {
      // Destroy the session completely
      if ((req as any).session) {
        (req as any).session.destroy((err: any) => {
          if (err) {
            console.error('Session destroy error:', err);
            return res.status(500).json({ message: 'Logout failed' });
          }

          // Clear the session cookie
          res.clearCookie('connect.sid');
          res.json({ success: true, message: 'Logged out successfully' });
        });
      } else {
        res.json({ success: true, message: 'No active session' });
      }
    } catch (error) {
      console.error('Logout error:', error);
      res.status(500).json({ message: 'Logout failed' });
    }
  });

  // OTP Store
  const otpStore = new Map<string, { otp: string; expires: number }>();

  // Request OTP
  app.post('/api/auth/request-otp', async (req, res) => {
    try {
      const { identifier, method, name } = req.body;

      if (!identifier) {
        return res.status(400).json({ message: 'Identifier is required' });
      }

      // Normalize identifier
      const normalizedIdentifier = identifier.trim().toLowerCase();

      // Generate 6-digit OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const expires = Date.now() + 5 * 60 * 1000; // 5 minutes

      otpStore.set(normalizedIdentifier, { otp, expires });

      console.log(`Generated OTP for ${normalizedIdentifier} (original: ${identifier}): ${otp}`);

      console.log(`Generated OTP for ${identifier}: ${otp}`);

      let deliveryStatus = 'sent';

      if (method === 'phone') {
        // Send SMS
        try {
          const result = await sendSMS(identifier, `Your Liminara verification code is: ${otp}`);
          if (!result.success) {
            console.error('Failed to send SMS:', result.error);
            deliveryStatus = 'failed';
          }
        } catch (smsError) {
          console.error('SMS sending error:', smsError);
          deliveryStatus = 'failed';
        }
      } else {
        // Send Email
        try {
          const transporter = createEmailTransporter();
          await transporter.sendMail({
            from: `"Liminara Security" <${process.env.SMTP_USERNAME}>`,
            to: identifier,
            subject: "Your Liminara Login Code",
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                <h2 style="color: #db2777; text-align: center;">Liminara Login Verification</h2>
                <p style="font-size: 16px; color: #333;">Hello,</p>
                <p style="font-size: 16px; color: #333;">Your verification code for Liminara is:</p>
                <div style="background-color: #fce7f3; padding: 15px; text-align: center; border-radius: 8px; margin: 20px 0;">
                  <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #be185d;">${otp}</span>
                </div>
                <p style="font-size: 14px; color: #666;">This code will expire in 5 minutes.</p>
                <p style="font-size: 14px; color: #666;">If you didn't request this code, please ignore this email.</p>
              </div>
            `
          });
          console.log(`Email OTP sent to ${identifier}`);
        } catch (emailError) {
          console.error('Email sending error:', emailError);
          deliveryStatus = 'failed';
        }
      }

      // In development or if delivery failed, return OTP in response for testing
      if (process.env.NODE_ENV !== 'production' || deliveryStatus === 'failed') {
        return res.json({
          success: true,
          message: deliveryStatus === 'failed' ? 'Failed to send OTP, but here it is for testing' : 'OTP sent (Dev Mode)',
          debugOtp: otp
        });
      }

      res.json({ success: true, message: 'OTP sent successfully' });
    } catch (error) {
      console.error('Error requesting OTP:', error);
      res.status(500).json({ message: 'Failed to request OTP' });
    }
  });

  // Verify OTP
  app.post('/api/auth/verify-otp', async (req, res) => {
    try {
      const { identifier, otp } = req.body;

      if (!identifier || !otp) {
        return res.status(400).json({ message: 'Identifier and OTP are required' });
      }

      // Normalize identifier
      const normalizedIdentifier = identifier.trim().toLowerCase();
      const normalizedOtp = otp.trim();

      const storedData = otpStore.get(normalizedIdentifier);

      console.log(`Verifying OTP for ${normalizedIdentifier}. Received: ${normalizedOtp}. Stored: ${storedData?.otp}`);

      if (!storedData) {
        return res.status(400).json({ message: 'OTP not found or expired' });
      }

      if (Date.now() > storedData.expires) {
        otpStore.delete(normalizedIdentifier);
        return res.status(400).json({ message: 'OTP expired' });
      }

      if (storedData.otp !== normalizedOtp) {
        return res.status(400).json({ message: 'Invalid OTP' });
      }

      // OTP valid, clear it
      otpStore.delete(normalizedIdentifier);

      // Determine if phone or email login
      const isPhoneLogin = !identifier.includes('@');

      // Create or update user in new storage
      const userIdentifier = normalizedIdentifier;
      await UserStorage.createOrUpdateUser(userIdentifier, {
        name: isPhoneLogin ? `User ${identifier}` : identifier.split('@')[0],
        email: !isPhoneLogin ? identifier : '',
        phone: isPhoneLogin ? identifier : ''
      });

      // Create session
      (req as any).session.user = {
        identifier: userIdentifier,
        email: !isPhoneLogin ? identifier : '',
        phone: isPhoneLogin ? identifier : '',
        name: isPhoneLogin ? `User ${identifier}` : identifier.split('@')[0],
        provider: 'otp'
      };

      res.json({ success: true, user: (req as any).session.user, token: 'session' });
    } catch (error) {
      console.error('Error verifying OTP:', error);
      res.status(500).json({ message: 'Failed to verify OTP' });
    }
  });

  // Profile route (protected)
  app.get('/profile', async (req, res) => {
    const user = (req as any).session?.user;
    if (!user) {
      return res.redirect('/login');
    }

    try {
      // Check if user exists in database, create if not
      const existingUser = await (await getStorage()).getUserByEmail(user.email);

      if (!existingUser && user.email) {
        // Create new user from session
        const newUser = await (await getStorage()).upsertUser({
          email: user.email,
          name: user.name || '',
          firstName: user.given_name || '',
          lastName: user.family_name || '',
          profileImageUrl: user.picture || '',
          provider: user.provider || 'demo'
        });

        return res.json(newUser);
      }

      res.json(existingUser);
    } catch (error) {
      console.error('Profile error:', error);
      res.status(500).json({ message: 'Failed to get profile' });
    }
  });

  // Sync Auth0 user with server session
  app.post('/api/auth/sync', async (req, res) => {
    try {
      const { user, localCartItems = [] } = req.body;

      if (!user || !user.email) {
        return res.status(400).json({ message: 'Invalid user data' });
      }

      // Store user in session
      (req as any).session.user = {
        id: user.sub || crypto.randomUUID(),
        email: user.email,
        name: user.name || '',
        firstName: user.given_name || '',
        lastName: user.family_name || '',
        profileImageUrl: user.picture || '',
        provider: 'auth0'
      };

      // Check if user exists in database, create if not
      let existingUser = await (await getStorage()).getUserByEmail(user.email);
      let dbUser;

      if (!existingUser) {
        const newUser = await (await getStorage()).upsertUser({
          email: user.email,
          name: user.name || '',
          firstName: user.given_name || '',
          lastName: user.family_name || '',
          profileImageUrl: user.picture || '',
          provider: 'auth0'
        });
        dbUser = newUser;
      } else {
        dbUser = existingUser;
      }

      // Migrate localStorage cart items to authenticated user's cart
      if (localCartItems.length > 0 && dbUser) {
        console.log(`Migrating ${localCartItems.length} localStorage cart items to authenticated user`);

        for (const localItem of localCartItems) {
          try {
            // Validate and add each item to the authenticated user's cart
            const cartData = {
              userId: dbUser.id,
              productId: localItem.productId || localItem.id,
              quantity: localItem.quantity || 1
            };

            // Validate the cart item data
            const validatedCartData = insertCartItemSchema.parse(cartData);
            await (await getStorage()).addToCart(validatedCartData);

            console.log(`Migrated item: ${cartData.productId} (qty: ${cartData.quantity})`);
          } catch (itemError) {
            console.error('Error migrating cart item:', itemError, localItem);
            // Continue with other items even if one fails
          }
        }

        console.log('Cart migration completed');
      }

      res.json(dbUser);
    } catch (error) {
      console.error('Auth sync error:', error);
      res.status(500).json({ message: 'Failed to sync authentication' });
    }
  });

  // Check authentication status
  app.get('/api/auth/me', async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user) {
        return res.status(401).json({ message: 'Not authenticated' });
      }

      // Get complete user data from database
      try {
        const dbUser = await (await getStorage()).getUserByEmail(user.email);

        if (dbUser) {
          // Merge session data with database data
          const completeUser = {
            ...user,
            name: dbUser.name || user.name,
            phone: dbUser.phone || '',
            address: dbUser.address || '',
            firstName: dbUser.firstName || user.given_name,
            lastName: dbUser.lastName || user.family_name,
            profileImageUrl: dbUser.profileImageUrl || user.picture
          };

          res.json(completeUser);
        } else {
          // Return session data if no database record
          res.json(user);
        }
      } catch (dbError) {
        console.error('Database error in auth/me:', dbError);
        // Fallback to session data
        res.json(user);
      }
    } catch (error) {
      console.error('Auth me error:', error);
      res.status(500).json({ message: 'Authentication error' });
    }
  });

  // Update user profile
  app.put('/api/auth/profile', async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const { name, email, phone, address } = req.body;

      // Update user in database
      await (await getStorage()).upsertUser({
        email: email || user.email,
        name: name || user.name,
        phone: phone || '',
        address: address || '',
        firstName: user.given_name || '',
        lastName: user.family_name || '',
        profileImageUrl: user.picture || '',
        provider: user.provider || 'auth0'
      });

      // Update session data
      (req as any).session.user = {
        ...user,
        name: name || user.name,
        email: email || user.email,
        phone: phone || '',
        address: address || ''
      };

      res.json({
        success: true,
        message: "Profile updated successfully",
        user: (req as any).session.user
      });
    } catch (error) {
      console.error('Profile update error:', error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });




  // Product Review routes
  app.get("/api/products/:id/reviews", async (req, res) => {
    try {
      const storage = await getStorage();
      const reviews = await storage.getProductReviews(req.params.id);
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.post("/api/products/:id/reviews", async (req, res) => {
    try {
      const storage = await getStorage();
      const reviewData = insertProductReviewSchema.parse({
        ...req.body,
        productId: req.params.id,
      });
      const review = await storage.createProductReview(reviewData);
      res.status(201).json(review);
    } catch (error) {
      console.error("Review error:", error);
      res.status(400).json({ message: "Invalid review data" });
    }
  });

  // Product Q&A routes
  app.get("/api/products/:id/questions", async (req, res) => {
    try {
      const storage = await getStorage();
      const questions = await storage.getProductQuestions(req.params.id);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch questions" });
    }
  });

  app.post("/api/products/:id/questions", async (req, res) => {
    try {
      const storage = await getStorage();
      const questionData = insertProductQuestionSchema.parse({
        ...req.body,
        productId: req.params.id,
      });
      const question = await storage.createProductQuestion(questionData);
      res.status(201).json(question);
    } catch (error) {
      console.error("Question error:", error);
      res.status(400).json({ message: "Invalid question data" });
    }
  });

  // Categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await (await getStorage()).getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.post("/api/categories", async (req, res) => {
    try {
      const categoryData = insertCategorySchema.parse(req.body);
      const category = await (await getStorage()).createCategory(categoryData);
      res.json(category);
    } catch (error) {
      console.error("Error creating category:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid category data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create category" });
      }
    }
  });

  // Subcategories
  app.get("/api/subcategories", async (req, res) => {
    try {
      const { categoryId } = req.query;
      const subcategories = await (await getStorage()).getSubcategories(categoryId as string);
      res.json(subcategories);
    } catch (error) {
      console.error("Error fetching subcategories:", error);
      res.status(500).json({ message: "Failed to fetch subcategories" });
    }
  });

  app.post("/api/subcategories", async (req, res) => {
    try {
      const subcategoryData = insertSubcategorySchema.parse(req.body);
      const subcategory = await (await getStorage()).createSubcategory(subcategoryData);
      res.json(subcategory);
    } catch (error) {
      console.error("Error creating subcategory:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid subcategory data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create subcategory" });
      }
    }
  });

  // Cart Management - Using dedicated cart storage
  app.get("/api/cart", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user || !user.identifier) {
        return res.status(401).json({ message: "Authentication required" });
      }

      // Get database user by email to get UUID
      const dbUser = await (await getStorage()).getUserByEmail(user.email || user.identifier);
      if (!dbUser) {
        return res.json([]);
      }

      const cartItems = await CartStorage.getCartItems(dbUser.id);
      const storage = await getStorage();

      const cartWithProducts = await Promise.all(
        cartItems.map(async (item) => {
          const product = await storage.getProduct(item.productId);
          return { ...item, product };
        })
      );

      res.json(cartWithProducts);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ message: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user || !user.identifier) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { productId, quantity } = req.body;
      if (!productId) {
        return res.status(400).json({ message: "Product ID is required" });
      }

      // Get database user by email to get UUID
      const dbUser = await (await getStorage()).getUserByEmail(user.email || user.identifier);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      await CartStorage.addToCart(dbUser.id, productId, quantity || 1);
      res.json({ success: true, message: "Added to cart" });
    } catch (error) {
      console.error("Error adding to cart:", error);
      res.status(500).json({ message: "Failed to add to cart" });
    }
  });

  app.patch("/api/cart/:productId", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user || !user.identifier) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { productId } = req.params;
      const { quantity } = req.body;

      if (quantity === undefined || quantity < 0) {
        return res.status(400).json({ message: "Valid quantity is required" });
      }

      // Get database user by email to get UUID
      const dbUser = await (await getStorage()).getUserByEmail(user.email || user.identifier);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      await CartStorage.updateCartItem(dbUser.id, productId, quantity);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating cart item:", error);
      res.status(500).json({ message: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:productId", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user || !user.identifier) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { productId } = req.params;

      // Get database user by email to get UUID
      const dbUser = await (await getStorage()).getUserByEmail(user.email || user.identifier);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      await CartStorage.removeFromCart(dbUser.id, productId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error removing from cart:", error);
      res.status(500).json({ message: "Failed to remove from cart" });
    }
  });

  // Wishlist Management - Using dedicated wishlist storage
  app.get("/api/wishlist", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user || !user.identifier) {
        return res.status(401).json({ message: "Authentication required" });
      }

      // Get database user by email to get UUID
      const dbUser = await (await getStorage()).getUserByEmail(user.email || user.identifier);
      if (!dbUser) {
        return res.json([]);
      }

      const wishlistItems = await WishlistStorage.getWishlistItems(dbUser.id);
      const storage = await getStorage();

      const wishlistWithProducts = await Promise.all(
        wishlistItems.map(async (item) => {
          const product = await storage.getProduct(item.productId);
          return { ...item, product };
        })
      );

      res.json(wishlistWithProducts);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
      res.status(500).json({ message: "Failed to fetch wishlist" });
    }
  });

  app.post("/api/wishlist", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user || !user.identifier) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { productId } = req.body;
      if (!productId) {
        return res.status(400).json({ message: "Product ID is required" });
      }

      // Get database user by email to get UUID
      const dbUser = await (await getStorage()).getUserByEmail(user.email || user.identifier);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      await WishlistStorage.addToWishlist(dbUser.id, productId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      res.status(500).json({ message: "Failed to add to wishlist" });
    }
  });

  app.delete("/api/wishlist/:productId", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user || !user.identifier) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const { productId } = req.params;

      // Get database user by email to get UUID
      const dbUser = await (await getStorage()).getUserByEmail(user.email || user.identifier);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      await WishlistStorage.removeFromWishlist(dbUser.id, productId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      res.status(500).json({ message: "Failed to remove from wishlist" });
    }
  });

  // Products
  app.get("/api/products", async (req, res) => {
    try {
      const { search, category, categoryId, subcategoryId, minPrice, maxPrice, featured, isDeal } = req.query;
      const filters = {
        search: search as string,
        category: category as string,
        categoryId: categoryId as string,
        subcategoryId: subcategoryId as string,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        featured: featured === 'true',
        isDeal: isDeal === 'true',
      };

      const products = await (await getStorage()).getProducts(filters);
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/featured", async (req, res) => {
    try {
      const products = await (await getStorage()).getFeaturedProducts();
      res.json(products);
    } catch (error) {
      console.error("Error fetching featured products:", error);
      res.status(500).json({ message: "Failed to fetch featured products" });
    }
  });

  app.get("/api/products/deals", async (req, res) => {
    try {
      const products = await (await getStorage()).getDealProducts();
      res.json(products);
    } catch (error) {
      console.error("Error fetching deal products:", error);
      res.status(500).json({ message: "Failed to fetch deal products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await (await getStorage()).getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const productData = insertProductSchema.parse(req.body);
      const product = await (await getStorage()).createProduct(productData);
      res.json(product);
    } catch (error) {
      console.error("Error creating product:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid product data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create product" });
      }
    }
  });

  // Image search endpoint
  app.post("/api/products/search-by-image", upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image file provided" });
      }

      console.log("Processing image search request...");

      const imageBuffer = req.file.buffer;
      console.log("Processing image search, size:", req.file.size);

      // For now, implement a simple similarity search based on product categories and features
      // In a production system, you'd use AI/ML services like Google Vision API, AWS Rekognition, etc.
      const similarProducts = await findSimilarProductsByImage(imageBuffer);

      console.log(`Found ${similarProducts.length} similar products`);
      res.json(similarProducts);
    } catch (error) {
      console.error("Error processing image search:", error);
      res.status(500).json({ message: "Failed to process image search" });
    }
  });

  // Contact operations
  app.post("/api/contact", async (req, res) => {
    try {
      const inquiryData = insertContactInquirySchema.parse(req.body);

      // Save to database
      const inquiry = await (await getStorage()).createContactInquiry(inquiryData);

      // Save to JSON file
      const jsonFilePath = path.join(process.cwd(), "contact_inquiries.json");
      let inquiries = [];

      try {
        if (fs.existsSync(jsonFilePath)) {
          const fileContent = fs.readFileSync(jsonFilePath, "utf-8");
          inquiries = JSON.parse(fileContent);
        }
      } catch (readError) {
        console.error("Error reading contact_inquiries.json:", readError);
        // Continue with empty array if file is corrupt or unreadable
      }

      inquiries.push({
        ...inquiry,
        submittedAt: new Date().toISOString()
      });

      fs.writeFileSync(jsonFilePath, JSON.stringify(inquiries, null, 2));

      res.status(201).json(inquiry);
    } catch (error) {
      console.error("Error submitting contact inquiry:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid inquiry data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to submit inquiry" });
      }
    }
  });

  // Cart operations - require authentication for persistent cart
  app.get("/api/cart", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (user) {
        // Get user from database first
        const dbUser = await (await getStorage()).getUserByEmail(user?.email || '');
        if (dbUser) {
          const cartItems = await (await getStorage()).getCartItems(dbUser.id);
          const storage = await getStorage();

          // Include product details with each cart item
          const cartWithProducts = await Promise.all(
            cartItems.map(async (item: any) => {
              const product = await storage.getProduct(item.productId);
              return { ...item, product };
            })
          );

          return res.json(cartWithProducts);
        }
      }
      // Return empty cart for non-authenticated users
      res.json([]);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ message: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (user) {
        const dbUser = await (await getStorage()).getUserByEmail(user?.email || '');
        if (dbUser) {
          const cartData = insertCartItemSchema.parse({ ...req.body, userId: dbUser.id });
          const cartItem = await (await getStorage()).addToCart(cartData);
          return res.json(cartItem);
        }
      }
      // For non-authenticated users, return success and let frontend handle localStorage
      res.json({ success: true, message: "Item added to cart" });
    } catch (error) {
      console.error("Error adding to cart:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid cart data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to add to cart" });
      }
    }
  });

  app.put("/api/cart/:id", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (user) {
        const { quantity } = req.body;
        const cartItem = await (await getStorage()).updateCartItem(req.params.id, quantity);
        if (!cartItem) {
          return res.status(404).json({ message: "Cart item not found" });
        }
        return res.json(cartItem);
      }
      // For non-authenticated users, return success and let frontend handle localStorage
      res.json({ success: true, message: "Cart item updated" });
    } catch (error) {
      console.error("Error updating cart item:", error);
      res.status(500).json({ message: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:id", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (user) {
        await (await getStorage()).removeFromCart(req.params.id);
        return res.json({ message: "Item removed from cart" });
      }
      // For non-authenticated users, return success and let frontend handle localStorage
      res.json({ message: "Item removed from cart" });
    } catch (error) {
      console.error("Error removing from cart:", error);
      res.status(500).json({ message: "Failed to remove from cart" });
    }
  });

  // Wishlist operations - require authentication for persistent wishlist
  app.get("/api/wishlist", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (user) {
        const dbUser = await (await getStorage()).getUserByEmail(user?.email || '');
        if (dbUser) {
          const wishlistItems = await (await getStorage()).getWishlistItems(dbUser.id);
          return res.json(wishlistItems);
        }
      }
      // Return empty wishlist for non-authenticated users
      res.json([]);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
      res.status(500).json({ message: "Failed to fetch wishlist" });
    }
  });

  app.post("/api/wishlist", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (user) {
        const dbUser = await (await getStorage()).getUserByEmail(user?.email || '');
        if (dbUser) {
          const wishlistData = insertWishlistItemSchema.parse({ ...req.body, userId: dbUser.id });
          const wishlistItem = await (await getStorage()).addToWishlist(wishlistData);
          return res.json(wishlistItem);
        }
      }
      // For non-authenticated users, return 401 to trigger frontend localStorage fallback
      res.status(401).json({ message: "Authentication required" });
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid wishlist data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to add to wishlist" });
      }
    }
  });

  app.delete("/api/wishlist/:productId", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (user) {
        const dbUser = await (await getStorage()).getUserByEmail(user?.email || '');
        if (dbUser) {
          await (await getStorage()).removeFromWishlist(dbUser.id, req.params.productId);
          return res.json({ message: "Item removed from wishlist" });
        }
      }
      // For non-authenticated users, return 401 to trigger frontend localStorage fallback  
      res.status(401).json({ message: "Authentication required" });
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      res.status(500).json({ message: "Failed to remove from wishlist" });
    }
  });

  // Protected checkout route - requires authentication
  app.get("/checkout", (req, res) => {
    const user = (req as any).session?.user;
    if (!user) {
      // Redirect to home page - client-side Auth0 will handle authentication
      return res.redirect('/?auth=required&returnTo=/checkout');
    }
    res.redirect('/?page=checkout');
  });

  // Helpdesk/Support endpoints  
  app.post('/api/support/tickets', async (req, res) => {
    try {
      const { customerName, customerEmail, customerPhone, subject, message, priority = 'medium' } = req.body;

      if (!customerName || !customerEmail || !subject || !message) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      // In a real implementation, this would save to a support ticket database
      const ticketId = `TICKET-${Date.now()}`;

      const ticketData = {
        ticketId,
        customerName,
        customerEmail,
        subject: subject,
        priority
      };

      console.log('Support ticket created:', ticketData);

      // Email service removed - ticket created successfully

      res.json({
        success: true,
        ticketId,
        message: 'Support ticket created successfully'
      });
    } catch (error) {
      console.error('Error creating support ticket:', error);
      res.status(500).json({ message: 'Failed to create support ticket' });
    }
  });

  app.post('/api/helpdesk/chat', async (req, res) => {
    try {
      const { message, ticketId } = req.body;
      const user = (req as any).session?.user;

      if (!message) {
        return res.status(400).json({ message: 'Message is required' });
      }

      // In a real implementation, this would save to chat history and potentially notify support staff
      const chatMessage = {
        id: Date.now().toString(),
        message,
        sender: 'customer',
        timestamp: new Date().toISOString(),
        senderName: user?.name || user?.email || 'Customer'
      };

      console.log('Chat message sent:', chatMessage);

      res.json(chatMessage);
    } catch (error) {
      console.error('Error sending chat message:', error);
      res.status(500).json({ message: 'Failed to send message' });
    }
  });

  app.get('/api/helpdesk/tickets', async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      // In a real implementation, this would fetch from database
      // For now, return empty array
      res.json([]);
    } catch (error) {
      console.error('Error fetching tickets:', error);
      res.status(500).json({ message: 'Failed to fetch tickets' });
    }
  });

  // Appointment booking endpoints
  app.post('/api/appointments', async (req, res) => {
    try {
      const user = (req as any).session?.user;

      const {
        customerName,
        customerEmail,
        customerPhone,
        appointmentDate,
        appointmentTime,
        meetingType = 'virtual_showroom',
        notes,
        date,
        time,
        type
      } = req.body;

      // Handle both old and new format
      const finalDate = date || appointmentDate;
      const finalTime = time || appointmentTime;
      const finalType = type || meetingType;

      if (!customerName || !customerEmail || !finalDate || !finalTime) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      // Email rate limiting removed
      const appointmentId = `APT-${Date.now()}`;

      // In a real implementation, this would save to database
      const appointment = {
        id: appointmentId,
        customerName,
        customerEmail,
        customerPhone: customerPhone || '',
        date: finalDate,
        time: finalTime,
        type: finalType,
        status: 'scheduled',
        notes: notes || '',
        createdAt: new Date().toISOString(),
        userId: user?.id || 'guest'
      };

      console.log('Appointment booked:', appointment);

      // Send appointment emails via PHP handler
      try {
        const phpEmailData = {
          customerName,
          customerEmail,
          customerPhone: customerPhone || '',
          appointmentDate: finalDate,
          appointmentTime: finalTime,
          meetingType: finalType,
          notes: notes || ''
        };

        // Execute PHP script directly
        const { spawn } = await import('child_process');
        const php = spawn('php', ['php/handlers/book_meeting.php'], {
          stdio: ['pipe', 'pipe', 'pipe']
        });

        // Send JSON data to PHP script
        php.stdin.write(JSON.stringify(phpEmailData));
        php.stdin.end();

        let output = '';
        let errorOutput = '';

        php.stdout.on('data', (data) => {
          output += data.toString();
        });

        php.stderr.on('data', (data) => {
          errorOutput += data.toString();
        });

        php.on('close', (code) => {
          if (code === 0 && output) {
            try {
              const emailResult = JSON.parse(output);
              console.log('📧 Meeting emails sent successfully:', emailResult);
            } catch (parseError) {
              console.log('📧 Meeting emails processed:', output);
            }
          } else {
            console.error('❌ Meeting email sending failed:', errorOutput || output);
          }
        });

      } catch (emailError) {
        console.error('❌ Meeting email error:', emailError);
        // Don't fail the main request if email fails
      }

      res.json(appointment);
    } catch (error) {
      console.error('Error booking appointment:', error);
      res.status(500).json({ message: 'Failed to book appointment' });
    }
  });

  app.get('/api/appointments', async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      // In a real implementation, this would fetch from database
      // For now, return empty array
      res.json([]);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      res.status(500).json({ message: 'Failed to fetch appointments' });
    }
  });

  // Video call endpoints
  app.post('/api/video-call/start', async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      const { appointmentId } = req.body;

      // In a real implementation, this would:
      // 1. Validate the appointment
      // 2. Generate WebRTC connection details
      // 3. Notify the shop owner

      const sessionId = `VIDEO-${Date.now()}`;

      console.log('Video call started:', {
        sessionId,
        appointmentId,
        customer: user.name || user.email
      });

      res.json({
        success: true,
        sessionId,
        message: 'Video call session started'
      });
    } catch (error) {
      console.error('Error starting video call:', error);
      res.status(500).json({ message: 'Failed to start video call' });
    }
  });

  // Orders - require authentication

  // GET orders for authenticated user
  app.get("/api/orders", async (req, res) => {
    const user = (req as any).session?.user;
    if (!user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    try {
      const dbUser = await (await getStorage()).getUserByEmail(user?.email || '');
      if (!dbUser) {
        return res.status(401).json({ message: "User not found" });
      }

      const orders = await (await getStorage()).getOrders(dbUser.id);
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  // Get a specific order by ID
  app.get("/api/orders/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const order = await (await getStorage()).getOrder(id);

      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ message: "Failed to fetch order" });
    }
  });

  // POST new order (supports both authenticated and COD guest checkout)
  app.post("/api/orders", async (req, res) => {
    const user = (req as any).session?.user;
    const { orderItems: orderItemsData, paymentMethod, ...orderData } = req.body;

    // Allow COD orders without authentication (guest checkout)
    const isCODOrder = paymentMethod === 'cod';

    if (!user && !isCODOrder) {
      return res.status(401).json({ message: 'Authentication required for online payments' });
    }

    try {
      let dbUser = null;
      let userId = null;

      // For authenticated users, get their database record
      if (user) {
        dbUser = await (await getStorage()).getUserByEmail(user?.email || '');
        if (!dbUser && !isCODOrder) {
          return res.status(401).json({ message: "User not found" });
        }
        userId = dbUser?.id;
      }

      // For COD guest checkout, create a temporary user if email is provided
      if (!dbUser && isCODOrder && orderData.customerEmail) {
        try {
          // Check if user exists by email
          const existingUser = await (await getStorage()).getUserByEmail(orderData.customerEmail);
          if (existingUser) {
            userId = existingUser.id;
          } else {
            // Create a new user for this COD order
            const newUser = await (await getStorage()).createUser({
              id: crypto.randomUUID(),
              name: orderData.customerName || 'Guest Customer',
              email: orderData.customerEmail,
              provider: 'guest',
              firstName: null,
              lastName: null,
              phone: orderData.customerPhone || null,
              address: orderData.shippingAddress || null,
              profileImageUrl: null,
              passwordHash: null,
              createdAt: new Date(),
              updatedAt: new Date()
            } as any);
            userId = newUser.id;
          }
        } catch (error) {
          console.log('Could not create/find user for COD order, continuing with null userId');
        }
      }

      // Create the main order - ensure total is string
      const orderToCreate = insertOrderSchema.parse({
        ...orderData,
        paymentMethod,
        userId: userId || null, // Allow null for guest orders
        total: String(orderData.total) // Convert total to string for schema
      });
      const order = await (await getStorage()).createOrder(orderToCreate);

      // Create order items if they exist
      if (orderItemsData && orderItemsData.length > 0) {
        const orderItems = orderItemsData.map((item: any) => ({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          price: item.price
        }));

        await (await getStorage()).addOrderItems(orderItems);
      }

      // Clear the user's cart after successful order creation (only if user is authenticated)
      if (dbUser) {
        await (await getStorage()).clearCart(dbUser.id);
      }

      // Send order confirmation emails
      try {
        await sendOrderConfirmationEmail({
          orderId: order.id,
          customerName: orderData.customerName || dbUser?.name || 'Valued Customer',
          customerEmail: orderData.customerEmail || dbUser?.email || '',
          customerPhone: orderData.customerPhone || '',
          total: String(orderData.total),
          paymentStatus: orderData.paymentStatus || 'pending',
          paymentMethod: paymentMethod || 'cod',
          shippingAddress: orderData.shippingAddress || '',
          orderItems: orderItemsData?.map((item: any) => ({
            productName: item.productName || 'Product',
            quantity: item.quantity || 1,
            price: item.price || 0
          })) || []
        });
        console.log(`📧 Order confirmation emails sent for order ${order.id}`);
      } catch (emailError) {
        console.error(`❌ Failed to send order confirmation emails for order ${order.id}:`, emailError);
        // Don't fail the order creation if email fails
      }

      // Send order confirmation SMS
      if (orderData.customerPhone) {
        try {
          const smsResult = await sendOrderConfirmationSms({
            orderId: order.id,
            customerName: orderData.customerName || dbUser?.name || 'Valued Customer',
            customerPhone: orderData.customerPhone,
            total: orderData.total,
            paymentStatus: orderData.paymentStatus || 'paid'
          });

          if (smsResult.success) {
            console.log(`📱 Order confirmation SMS sent for order ${order.id} to ${orderData.phone}`);
          } else {
            console.error(`❌ SMS failed for order ${order.id}: ${smsResult.error}`);
          }
        } catch (smsError) {
          console.error(`❌ Failed to send order confirmation SMS for order ${order.id}:`, smsError);
          // Don't fail the order creation if SMS fails
        }
      } else {
        console.log(`ℹ️ No phone number provided for order ${order.id}, skipping SMS`);
      }

      res.json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid order data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create order" });
      }
    }
  });

  // POST direct checkout order (for guest users and authenticated users)
  app.post("/api/orders/direct-checkout", async (req, res) => {
    try {
      const { orderItems: orderItemsData, customerEmail, ...orderData } = req.body;

      // For direct checkout, we might not have a logged-in user session
      const user = (req as any).session?.user;
      let userId = null;

      // If user is authenticated, link the order to their account
      if (user) {
        const dbUser = await (await getStorage()).getUserByEmail(user.email || '');
        if (dbUser) {
          userId = dbUser.id;
        }
      }

      // Email rate limiting removed

      // Create the main order with or without user association
      const orderToCreate = insertOrderSchema.parse({
        ...orderData,
        userId,
        paymentStatus: orderData.paymentStatus || 'paid' // Default to paid for successful payments
      });
      const order = await (await getStorage()).createOrder(orderToCreate);

      // Create order items if they exist
      if (orderItemsData && orderItemsData.length > 0) {
        const orderItems = orderItemsData.map((item: any) => ({
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          price: item.price
        }));

        await (await getStorage()).addOrderItems(orderItems);
      }

      // Clear the user's cart if they are authenticated
      if (userId) {
        await (await getStorage()).clearCart(userId);
      }

      // Send order confirmation emails
      try {
        await sendOrderConfirmationEmail({
          orderId: order.id,
          customerName: orderData.fullName || 'Valued Customer',
          customerEmail: customerEmail || orderData.email,
          customerPhone: orderData.phone || '',
          total: String(orderData.total),
          paymentStatus: orderData.paymentStatus || 'paid',
          paymentMethod: orderData.paymentMethod || 'Online Payment',
          shippingAddress: `${orderData.fullName || ''}, ${orderData.address || ''}, ${orderData.city || ''}, ${orderData.state || ''}, ${orderData.zipCode || ''}`.trim(),
          orderItems: orderItemsData?.map((item: any) => ({
            productName: item.productName || 'Product',
            quantity: item.quantity || 1,
            price: item.price || 0
          })) || []
        });
        console.log(`📧 Order confirmation emails sent for order ${order.id}`);
      } catch (emailError) {
        console.error(`❌ Failed to send order confirmation emails for order ${order.id}:`, emailError);
        // Don't fail the order creation if email fails
      }

      // Send order confirmation SMS
      if (orderData.phone) {
        try {
          const smsResult = await sendOrderConfirmationSms({
            orderId: order.id,
            customerName: orderData.fullName || 'Valued Customer',
            customerPhone: orderData.phone,
            total: orderData.total,
            paymentStatus: orderData.paymentStatus || 'paid'
          });

          if (smsResult.success) {
            console.log(`📱 Order confirmation SMS sent for order ${order.id} to ${orderData.phone}`);
          } else {
            console.error(`❌ SMS failed for order ${order.id}: ${smsResult.error}`);
          }
        } catch (smsError) {
          console.error(`❌ Failed to send order confirmation SMS for order ${order.id}:`, smsError);
          // Don't fail the order creation if SMS fails
        }
      } else {
        console.log(`ℹ️ No phone number provided for order ${order.id}, skipping SMS`);
      }

      res.json(order);
    } catch (error) {
      console.error("Error creating direct checkout order:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid order data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create order" });
      }
    }
  });

  // Cancel order endpoint
  app.post("/api/orders/:id/cancel", async (req, res) => {
    try {
      const user = (req as any).session?.user;
      if (!user) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const dbUser = await (await getStorage()).getUserByEmail(user.email || '');
      if (!dbUser) {
        return res.status(401).json({ message: "User not found" });
      }

      const { id } = req.params;
      const { reason, details, customerEmail, customerName } = req.body;
      const order = await (await getStorage()).getOrder(id);

      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      // Check if user owns the order
      if (order.userId !== dbUser.id) {
        return res.status(403).json({ message: "Access denied - not your order" });
      }

      // Check if order can be cancelled
      if (!['pending', 'processing', 'confirmed'].includes(order.status || 'pending')) {
        return res.status(400).json({
          message: "Order cannot be cancelled at this stage. Only pending, processing, or confirmed orders can be cancelled."
        });
      }

      // Update order status to cancelled
      const updatedOrder = await (await getStorage()).updateOrderStatus(id, 'cancelled');

      // Send cancellation confirmation emails using PHP integration
      // SECURITY FIX: Use server-sourced user data only, never trust client data
      try {
        const { spawn } = await import('child_process');
        const phpData = JSON.stringify({
          orderId: order.id,
          customerName: dbUser.name || order.customerName || 'Valued Customer',
          customerEmail: dbUser.email || order.customerEmail,
          reason: reason || 'Not specified',
          details: details || '',
          orderTotal: order.total,
          cancellationDate: new Date().toISOString()
        });

        const phpProcess = spawn('php', ['php/handlers/order_cancellation.php'], {
          stdio: ['pipe', 'pipe', 'pipe'],
          cwd: process.cwd()
        });

        // Write data with proper encoding and flush
        phpProcess.stdin.write(phpData + '\n', 'utf8');
        phpProcess.stdin.end();

        let phpOutput = '';
        let phpError = '';

        phpProcess.stdout.on('data', (data: any) => {
          phpOutput += data.toString();
        });

        phpProcess.stderr.on('data', (data: any) => {
          phpError += data.toString();
        });

        await new Promise((resolve) => {
          phpProcess.on('close', (code: any) => {
            if (code === 0 && phpOutput.trim()) {
              try {
                const phpResult = JSON.parse(phpOutput.trim());
                console.log('📧 Cancellation emails sent via PHP integration:', phpResult);
              } catch (parseError) {
                console.error('❌ Failed to parse PHP response:', phpOutput);
              }
            } else {
              console.error(`❌ PHP process failed with code ${code}:`, phpError || 'No error output');
            }
            resolve(void 0);
          });
        });

      } catch (emailError) {
        console.error(`❌ Failed to send cancellation emails for order ${order.id}:`, emailError);
        // Don't fail the cancellation if email fails
      }

      res.json({
        success: true,
        message: "Order cancelled successfully. Confirmation emails have been sent.",
        order: updatedOrder
      });
    } catch (error) {
      console.error("Error cancelling order:", error);
      res.status(500).json({ message: "Failed to cancel order" });
    }
  });

  // Payment config - WhatsApp ordering
  app.get("/api/payment/config", (req, res) => {
    res.json({ whatsapp: WHATSAPP_NUMBER, enabled: false, isMock: true });
  });

  // Razorpay order creation endpoint
  app.post("/api/create-razorpay-order", async (req, res) => {
    res.json({ whatsapp: WHATSAPP_NUMBER, message: "Please order via WhatsApp" });
  });

  // Stripe payment intent creation endpoint
  app.post("/api/create-payment-intent", async (req, res) => {
    res.json({ whatsapp: WHATSAPP_NUMBER, message: "Please order via WhatsApp" });
  });

  app.post("/api/verify-razorpay-payment", async (req, res) => {
    res.json({ success: true, whatsapp: WHATSAPP_NUMBER });
  });

  // Direct payment verification endpoint (for cases where Razorpay order creation failed but payment succeeded)
  app.post("/api/verify-direct-payment", async (req, res) => {
    res.json({ success: true, whatsapp: WHATSAPP_NUMBER });
  });

  // Stripe payment verification endpoint
  app.post("/api/verify-stripe-payment", async (req, res) => {
    res.json({ success: true, whatsapp: WHATSAPP_NUMBER });
  });

  // COD Order creation endpoint
  app.post("/api/orders/cod", async (req, res) => {
    try {
      const { orderId, customerName, customerEmail, customerPhone, total, paymentStatus, paymentMethod, transactionId, shippingAddress, orderItems } = req.body;

      // Validate required fields
      if (!orderId || !customerName || !customerEmail || !total) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
      }

      // Get user session for authentication
      const sessionUser = (req.session as any)?.user;
      if (!sessionUser) {
        return res.status(401).json({ success: false, message: "Authentication required" });
      }

      // Get user from database using email (more reliable than session ID)
      const dbUser = await (await getStorage()).getUserByEmail(sessionUser.email);
      if (!dbUser) {
        return res.status(404).json({ success: false, message: "User not found" });
      }

      // Create order data for PHP email (without orderItems)
      const emailOrderData = {
        orderId,
        customerName,
        customerEmail,
        customerPhone: customerPhone || '',
        total,
        paymentStatus: paymentStatus || 'COD - Payment Pending',
        paymentMethod: paymentMethod || 'Cash on Delivery',
        transactionId: transactionId || orderId,
        shippingAddress: shippingAddress || '',
        orderItems: orderItems || []
      };

      // Extract order items from request
      const { orderItems: orderItemsData, ...orderDataForDb } = req.body;

      // Create order in database
      const orderToCreate = insertOrderSchema.parse({
        ...orderDataForDb,
        userId: dbUser.id,
        paymentStatus: paymentStatus || 'COD - Payment Pending'
      });
      const order = await (await getStorage()).createOrder(orderToCreate);

      // Create order items if they exist
      if (orderItemsData && orderItemsData.length > 0) {
        const orderItems = orderItemsData.map((item: any) => ({
          orderId: order.id,
          productId: item.productId || '',
          quantity: item.quantity || 1,
          price: item.price || 0
        }));
        await (await getStorage()).addOrderItems(orderItems);
      }

      // Send emails using existing PHP integration
      try {
        const { spawn } = await import('child_process');
        const php = spawn('php', ['php/handlers/order_success.php'], {
          stdio: ['pipe', 'pipe', 'pipe']
        });

        // Send order data to PHP script
        php.stdin.write(JSON.stringify(emailOrderData));
        php.stdin.end();

        let phpOutput = '';
        let phpError = '';

        php.stdout.on('data', (data) => {
          phpOutput += data.toString();
        });

        php.stderr.on('data', (data) => {
          phpError += data.toString();
        });

        php.on('close', (code) => {
          if (code === 0 && phpOutput) {
            try {
              const emailResult = JSON.parse(phpOutput);
              console.log('📧 PHP email handler success:', emailResult);
            } catch (parseError) {
              console.log('📧 PHP emails processed:', phpOutput);
            }
          } else {
            console.error('❌ PHP email handler failed:', phpError || phpOutput);
          }
        });

        console.log('📧 COD order emails sent via PHP integration');

      } catch (emailError) {
        console.error('Failed to send COD order emails via PHP:', emailError);
        // Don't fail the order if email fails
      }

      // Send SMS if phone number provided
      try {
        if (customerPhone) {
          await sendOrderConfirmationSms({
            customerName,
            customerPhone,
            orderId,
            total,
            paymentStatus: emailOrderData.paymentStatus
          });
          console.log('📱 COD SMS notification sent');
        }
      } catch (smsError) {
        console.error('SMS notification failed:', smsError);
      }

      // Return success response
      res.json({
        success: true,
        message: 'COD order created successfully',
        orderId: order.id,
        customerName,
        total,
        paymentStatus: emailOrderData.paymentStatus,
        emailSent: true
      });

    } catch (error) {
      console.error('COD order creation failed:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to create COD order',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Contact form
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactInquirySchema.parse(req.body);
      const inquiry = await (await getStorage()).createContactInquiry(contactData);

      // Send contact emails via PHP handler
      try {
        const phpEmailData = {
          name: `${contactData.firstName} ${contactData.lastName}`,
          email: contactData.email,
          phone: contactData.phone || '',
          company: '', // No company field in contact form
          subject: contactData.inquiryType,
          message: contactData.message,
          category: contactData.inquiryType
        };

        // Execute PHP script directly
        const { spawn } = await import('child_process');
        const php = spawn('php', ['php/handlers/contact_us.php'], {
          stdio: ['pipe', 'pipe', 'pipe']
        });

        // Send JSON data to PHP script
        php.stdin.write(JSON.stringify(phpEmailData));
        php.stdin.end();

        let output = '';
        let errorOutput = '';

        php.stdout.on('data', (data) => {
          output += data.toString();
        });

        php.stderr.on('data', (data) => {
          errorOutput += data.toString();
        });

        php.on('close', (code) => {
          if (code === 0 && output) {
            try {
              const emailResult = JSON.parse(output);
              console.log('📧 Contact emails sent successfully:', emailResult);
            } catch (parseError) {
              console.log('📧 Contact emails processed:', output);
            }
          } else {
            console.error('❌ Contact email sending failed:', errorOutput || output);
          }
        });

      } catch (emailError) {
        console.error('❌ Contact email error:', emailError);
        // Don't fail the main request if email fails
      }

      res.json(inquiry);
    } catch (error) {
      console.error("Error creating contact inquiry:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid contact data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create contact inquiry" });
      }
    }
  });

  // Product Reviews
  app.get("/api/products/:productId/reviews", async (req, res) => {
    try {
      const reviews = await (await getStorage()).getProductReviews(req.params.productId);
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching product reviews:", error);
      res.status(500).json({ message: "Failed to fetch product reviews" });
    }
  });

  // Upload review images
  app.post("/api/products/:productId/reviews/upload-images", upload.array('images', 5), async (req, res) => {
    try {
      const files = req.files as Express.Multer.File[];
      if (!files || files.length === 0) {
        return res.status(400).json({ message: "No images uploaded" });
      }

      // Create reviews-images directory if it doesn't exist
      const fs = await import('fs/promises');
      const path = await import('path');
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads', 'reviews');

      try {
        await fs.access(uploadsDir);
      } catch {
        await fs.mkdir(uploadsDir, { recursive: true });
      }

      const imageUrls: string[] = [];

      // Save each uploaded image
      for (const file of files) {
        const filename = `review_${Date.now()}_${Math.random().toString(36).substring(2, 15)}.${file.mimetype.split('/')[1]}`;
        const filepath = path.join(uploadsDir, filename);

        await fs.writeFile(filepath, file.buffer);
        imageUrls.push(`/uploads/reviews/${filename}`);
      }

      // Store image metadata in JSON file for backup/reference
      const metadataFile = path.join(uploadsDir, 'images_metadata.json');
      let metadata = [];

      try {
        const existingMetadata = await fs.readFile(metadataFile, 'utf-8');
        metadata = JSON.parse(existingMetadata);
      } catch {
        // File doesn't exist yet, start with empty array
      }

      // Add new image metadata
      metadata.push({
        productId: req.params.productId,
        uploadedAt: new Date().toISOString(),
        images: imageUrls
      });

      await fs.writeFile(metadataFile, JSON.stringify(metadata, null, 2));

      res.json({ imageUrls });
    } catch (error) {
      console.error("Error uploading review images:", error);
      res.status(500).json({ message: "Failed to upload images" });
    }
  });

  app.post("/api/products/:productId/reviews", async (req, res) => {
    try {
      const sessionUser = (req as any).session?.user;

      // Require authentication for review submission
      if (!sessionUser || !sessionUser.email) {
        return res.status(401).json({ message: "Authentication required to submit reviews" });
      }

      // Get user from database using email (consistent with other endpoints)
      const dbUser = await (await getStorage()).getUserByEmail(sessionUser.email);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      const reviewData = insertProductReviewSchema.parse({
        ...req.body,
        productId: req.params.productId,
        userId: dbUser.id,
      });

      const review = await (await getStorage()).createProductReview(reviewData);
      res.json(review);
    } catch (error) {
      console.error("Error creating product review:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid review data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create product review" });
      }
    }
  });

  // Product Q&A
  app.get("/api/products/:productId/questions", async (req, res) => {
    try {
      const questions = await (await getStorage()).getProductQuestions(req.params.productId);
      res.json(questions);
    } catch (error) {
      console.error("Error fetching product questions:", error);
      res.status(500).json({ message: "Failed to fetch product questions" });
    }
  });

  app.post("/api/products/:productId/questions", async (req, res) => {
    try {
      const sessionUser = (req as any).session?.user;

      // Require authentication for question submission
      if (!sessionUser || !sessionUser.email) {
        return res.status(401).json({ message: "Authentication required to submit questions" });
      }

      // Get user from database using email (consistent with other endpoints)
      const dbUser = await (await getStorage()).getUserByEmail(sessionUser.email);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      const questionData = insertProductQuestionSchema.parse({
        ...req.body,
        productId: req.params.productId,
        userId: dbUser.id,
      });

      const question = await (await getStorage()).createProductQuestion(questionData);
      res.json(question);
    } catch (error) {
      console.error("Error creating product question:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid question data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create product question" });
      }
    }
  });

  // Update product question (for owners to add answers)
  app.put("/api/products/questions/:questionId", async (req, res) => {
    try {
      const questionData = req.body;
      const question = await (await getStorage()).updateProductQuestion(req.params.questionId, {
        ...questionData,
        answeredAt: questionData.answer ? new Date() : undefined
      });

      if (!question) {
        return res.status(404).json({ message: "Question not found" });
      }

      res.json(question);
    } catch (error) {
      console.error("Error updating product question:", error);
      res.status(500).json({ message: "Failed to update product question" });
    }
  });

  // User Address Routes
  app.get("/api/user/addresses", async (req, res) => {
    try {
      const sessionUser = (req as any).session?.user;
      if (!sessionUser || !sessionUser.email) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const dbUser = await (await getStorage()).getUserByEmail(sessionUser.email);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      const addresses = await (await getStorage()).getUserAddresses(dbUser.id);
      res.json(addresses);
    } catch (error) {
      console.error("Error fetching user addresses:", error);
      res.status(500).json({ message: "Failed to fetch addresses" });
    }
  });

  app.post("/api/user/addresses", async (req, res) => {
    try {
      const sessionUser = (req as any).session?.user;
      if (!sessionUser || !sessionUser.email) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const dbUser = await (await getStorage()).getUserByEmail(sessionUser.email);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      const addressData = insertUserAddressSchema.parse({
        ...req.body,
        userId: dbUser.id,
      });

      const address = await (await getStorage()).createUserAddress(addressData);
      res.json(address);
    } catch (error) {
      console.error("Error creating user address:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid address data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create address" });
      }
    }
  });

  app.put("/api/user/addresses/:id", async (req, res) => {
    try {
      const sessionUser = (req as any).session?.user;
      if (!sessionUser || !sessionUser.email) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const dbUser = await (await getStorage()).getUserByEmail(sessionUser.email);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      // Verify address belongs to user
      const addresses = await (await getStorage()).getUserAddresses(dbUser.id);
      const existingAddress = addresses.find(a => a.id === req.params.id);

      if (!existingAddress) {
        return res.status(404).json({ message: "Address not found" });
      }

      const address = await (await getStorage()).updateUserAddress(req.params.id, req.body);
      res.json(address);
    } catch (error) {
      console.error("Error updating user address:", error);
      res.status(500).json({ message: "Failed to update address" });
    }
  });

  app.delete("/api/user/addresses/:id", async (req, res) => {
    try {
      const sessionUser = (req as any).session?.user;
      if (!sessionUser || !sessionUser.email) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const dbUser = await (await getStorage()).getUserByEmail(sessionUser.email);
      if (!dbUser) {
        return res.status(404).json({ message: "User not found" });
      }

      const success = await (await getStorage()).deleteUserAddress(req.params.id, dbUser.id);
      if (success) {
        res.json({ message: "Address deleted successfully" });
      } else {
        res.status(404).json({ message: "Address not found" });
      }
    } catch (error) {
      console.error("Error deleting user address:", error);
      res.status(500).json({ message: "Failed to delete address" });
    }
  });

  // Email testing endpoint removed

  // All API routes are now integrated above in this main routes file

  // Register Admin and Delivery Dashboard routes
  registerAdminRoutes(app);

  app.get("/api/products/:id/reviews", async (req, res) => {
    try {
      const reviews = await (await getStorage()).getProductReviews(req.params.id);
      res.json(reviews || []);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  app.get("/api/products/:id/questions", async (req, res) => {
    try {
      const questions = await (await getStorage()).getProductQuestions(req.params.id);
      res.json(questions || []);
    } catch (error) {
      console.error("Error fetching questions:", error);
      res.status(500).json({ message: "Failed to fetch questions" });
    }
  });

  app.post("/api/products/:id/reviews", async (req, res) => {
    try {
      const reviewData = insertProductReviewSchema.parse({
        ...req.body,
        productId: req.params.id,
        status: "approved", // Auto-approve for demo
      });
      const review = await (await getStorage()).createProductReview(reviewData);
      res.status(201).json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(400).json({ message: "Invalid review data" });
    }
  });

  app.post("/api/products/:id/questions", async (req, res) => {
    try {
      const questionData = insertProductQuestionSchema.parse({
        ...req.body,
        productId: req.params.id,
        status: "pending",
      });
      const question = await (await getStorage()).createProductQuestion(questionData);
      res.status(201).json(question);
    } catch (error) {
      console.error("Error creating question:", error);
      res.status(400).json({ message: "Invalid question data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}