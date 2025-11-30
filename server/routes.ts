import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

// Mock SMS notification function
// TODO: Replace with actual Twilio integration when available
async function sendSMSNotification(phone: string, message: string) {
  console.log(`📱 SMS Notification sent to ${phone}: ${message}`);
  // In production, integrate with Twilio or another SMS provider
  return true;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Order submission endpoint
  app.post("/api/orders", async (req, res) => {
    try {
      const { name, phone, address, quantity, productName, totalAmount } = req.body;
      
      // Validate required fields
      if (!name || !phone || !address || !quantity || !productName || !totalAmount) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Create order in storage
      const order = await storage.createOrder({
        name,
        phone,
        address,
        quantity: parseInt(quantity),
        productName,
        totalAmount: parseFloat(totalAmount)
      });

      // Send SMS notification to seller
      const sellerPhone = "9425712037"; // Your phone number
      const sellerMessage = `New Order! ${name} ordered ${quantity}x ${productName} (₹${totalAmount}). Contact: ${phone}`;
      await sendSMSNotification(sellerPhone, sellerMessage);

      // Send confirmation SMS to customer
      const customerMessage = `Thank you ${name}! Your order of ${quantity}x ${productName} (₹${totalAmount}) has been received. We'll contact you soon.`;
      await sendSMSNotification(phone, customerMessage);

      res.json({ 
        success: true, 
        order,
        message: "Order placed successfully! SMS notifications sent."
      });
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  return httpServer;
}
