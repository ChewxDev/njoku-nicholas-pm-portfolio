import { Handler } from '@netlify/functions';
import { insertContactSubmissionSchema } from '../../shared/schema.js';
import { z } from 'zod';
import { storage } from '../../server/storage.js';
import { sendContactFormEmail, sendAutoReply } from '../../server/email.js';

export const handler: Handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Content-Type': 'application/json',
  };

  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ message: 'Method not allowed' }),
    };
  }

  try {
    const validatedData = insertContactSubmissionSchema.parse(JSON.parse(event.body || '{}'));
    const submission = await storage.createContactSubmission(validatedData);
    
    // Send email notifications
    try {
      await sendContactFormEmail(submission);
      await sendAutoReply(submission);
      console.log('Email notifications sent successfully');
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the request if email fails - form submission is still valid
    }
    
    // Log successful submission
    console.log(`New contact submission received from ${submission.name} (${submission.email})`);
    console.log(`Project: ${submission.projectType}, Timeline: ${submission.timeline}, Budget: ${submission.budget}`);
    
    return {
      statusCode: 201,
      headers,
      body: JSON.stringify({ 
        message: "Thank you for your message! I'll review your project details and get back to you within 24-48 hours.", 
        id: submission.id 
      }),
    };
  } catch (error) {
    console.error('Contact form error:', error);
    
    if (error instanceof z.ZodError) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ 
          message: "Invalid form data", 
          errors: error.errors 
        }),
      };
    } else {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ message: "Failed to send message" }),
      };
    }
  }
};