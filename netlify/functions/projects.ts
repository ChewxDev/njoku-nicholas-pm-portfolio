import { Handler } from '@netlify/functions';

// Project data directly in the function
const projects = [
  {
    "title": "Inventory Management System Implementation",
    "company": "US Pawn & Jewelry",
    "duration": "6 months",
    "teamSize": "12 members",
    "description": "Led cross-functional implementation of new inventory management software for precious metals, jewelry, and collectibles worth over $2M.",
    "role": "Project Manager & Team Lead",
    "responsibilities": [
      "Led cross-functional project team including IT, operations, and compliance staff",
      "Designed comprehensive training program for new inventory management software",
      "Coordinated stakeholder communications and progress reporting to executive team",
      "Implemented quality assurance protocols and compliance monitoring systems"
    ],
    "achievements": [
      "Reduced transaction processing time by 25% through streamlined workflows",
      "Achieved 100% compliance with state pawn regulations during implementation",
      "Improved document retrieval time by 40% with digital filing systems",
      "Maintained project timeline with zero budget overruns"
    ],
    "metrics": [
      {
        "label": "Processing Time Reduction",
        "value": "25%",
        "description": "Faster transaction processing"
      },
      {
        "label": "Staff Members Trained",
        "value": "8",
        "description": "Team members successfully onboarded"
      },
      {
        "label": "Inventory Value Managed",
        "value": "$2M+",
        "description": "Total merchandise tracked"
      }
    ],
    "skills": ["Project Planning", "Staff Training", "Change Management", "Compliance Management"],
    "color": "primary",
    "icon": "fas fa-warehouse",
    "id": "9637acee-552b-4f10-91d9-0a485319cc9d"
  },
  {
    "title": "Multi-Platform Content Strategy Execution",
    "company": "Convertain Limited",
    "duration": "12 months",
    "teamSize": "8 members",
    "description": "Managed end-to-end campaign execution across Twitch and YouTube platforms, driving significant audience growth and engagement.",
    "role": "Social Media Manager & Project Manager",
    "responsibilities": [
      "Managed end-to-end campaign execution across Twitch and YouTube platforms",
      "Coordinated with creators, designers, and marketing teams for content alignment",
      "Monitored KPIs and adjusted strategies to meet quarterly growth targets",
      "Streamlined workflows to improve project turnaround times"
    ],
    "achievements": [
      "Drove 50% increase in average YouTube video views through strategic content repurposing",
      "Grew combined channel subscribers by 20% and Twitch followers by 25%",
      "Reduced project turnaround time by 20% through process optimization",
      "Ensured all campaigns met deadlines, budgets, and quality standards"
    ],
    "metrics": [
      {
        "label": "Video Views Increase",
        "value": "50%",
        "description": "Average YouTube performance boost"
      },
      {
        "label": "Follower Growth",
        "value": "25%",
        "description": "Twitch audience expansion"
      },
      {
        "label": "Faster Project Delivery",
        "value": "20%",
        "description": "Reduced turnaround time"
      }
    ],
    "skills": ["Campaign Management", "KPI Tracking", "Cross-functional Coordination", "Process Optimization"],
    "color": "secondary",
    "icon": "fas fa-video",
    "id": "1868a2aa-4aaf-4ce3-b7f8-bb8a293411e7"
  },
  {
    "title": "Digital Transformation Initiative",
    "company": "Lean Geeks (Xagency)",
    "duration": "12 months",
    "teamSize": "15+ projects",
    "description": "Managed simultaneous digital transformation projects with software engineers, designers, and stakeholders, ensuring high success rates and budget compliance.",
    "role": "Project Manager & Digital Transformation Lead",
    "responsibilities": [
      "Managed simultaneous digital transformation projects with software engineers and stakeholders",
      "Conducted comprehensive project planning, monitoring, and control activities",
      "Identified and mitigated project risks with corrective action implementation",
      "Maintained detailed project documentation and stakeholder communications"
    ],
    "achievements": [
      "Successfully delivered 92% of digital projects within budget constraints",
      "Improved project delivery efficiency by 25% through process improvements",
      "Maintained project success rate of 88% or higher across portfolio",
      "Reduced time-to-hire by 20% through optimized recruitment processes"
    ],
    "metrics": [
      {
        "label": "On-Budget Delivery",
        "value": "92%",
        "description": "Projects completed within budget"
      },
      {
        "label": "Project Success Rate",
        "value": "88%",
        "description": "Overall portfolio success"
      },
      {
        "label": "Efficiency Improvement",
        "value": "25%",
        "description": "Process optimization gains"
      }
    ],
    "skills": ["Portfolio Management", "Risk Mitigation", "Budget Control", "Team Coordination"],
    "color": "purple",
    "icon": "fas fa-laptop-code",
    "id": "c60c8441-e7ad-44f0-9cbf-4fab977a8dee"
  },
  {
    "title": "Customer Service Process Optimization",
    "company": "Outsource Global Nig. Ltd.",
    "duration": "15 months",
    "teamSize": "20+ agents",
    "description": "Led implementation of new knowledge base system and process improvements for customer support team, achieving exceptional satisfaction rates.",
    "role": "Customer Support Manager",
    "responsibilities": [
      "Led implementation of new knowledge base system for customer support team",
      "Managed complete employee lifecycle from recruitment to performance management",
      "Designed and executed process improvements to increase resolution efficiency",
      "Provided strategic insights to senior management on operational improvements"
    ],
    "achievements": [
      "Achieved 98% first contact resolution rate, reducing escalations significantly",
      "Implemented knowledge base system increasing first-contact resolution by 20%",
      "Maintained consistent 95%+ customer satisfaction rating throughout tenure",
      "Ensured 100% compliance with company policies and legal requirements"
    ],
    "metrics": [
      {
        "label": "First Contact Resolution",
        "value": "98%",
        "description": "Issues resolved immediately"
      },
      {
        "label": "Customer Satisfaction",
        "value": "95%",
        "description": "Consistent high ratings"
      },
      {
        "label": "Resolution Rate Improvement",
        "value": "20%",
        "description": "Knowledge base impact"
      }
    ],
    "skills": ["Process Improvement", "Knowledge Management", "Team Management", "Performance Optimization"],
    "color": "orange",
    "icon": "fas fa-cog",
    "id": "af81d94e-51e6-4450-adaf-d9c18d89bda0"
  }
];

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

  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ message: 'Method not allowed' }),
    };
  }

  try {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(projects),
    };
  } catch (error) {
    console.error('Error fetching projects:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ message: 'Failed to fetch projects' }),
    };
  }
};