import type { TaxonomyNode } from '../api/submissionsApi';

export const MOCK_TAXONOMY_TREE: Record<string, TaxonomyNode[]> = {
  // ROOT LEVEL (No parent)
  'root': [
    {
      id: 'mock-public',
      name: 'ৰাজহুৱা', // Public
      hasChildren: true,
      container: true,
      other: false,
      kind: 'CATEGORY',
      systemCode: 'PUBLIC'
    },
    {
      id: 'mock-private',
      name: 'ব্যক্তিগত', // Private
      hasChildren: true,
      container: true,
      other: false,
      kind: 'CATEGORY',
      systemCode: 'PRIVATE'
    }
  ],

  // LEVEL 2 (Children of Public)
  'mock-public': [
    {
      id: 'mock-health',
      name: 'স্বাস্থ্য', // Health
      hasChildren: true,
      container: true,
      other: false,
      kind: 'CATEGORY',
      systemCode: 'HEALTH'
    },
    {
      id: 'mock-apdcl',
      name: 'এপিডিচিএল (APDCL)', 
      hasChildren: true,
      container: true,
      other: false,
      kind: 'CATEGORY',
      systemCode: 'APDCL'
    }
  ],

  // LEVEL 3 (Children of Health)
  'mock-health': [
    {
      id: 'mock-gov-hospital',
      name: 'চৰকাৰী চিকিৎসালয়', // Government Hospital
      hasChildren: true,
      container: true,
      other: false,
      kind: 'CATEGORY',
      systemCode: 'GOV_HOSPITAL'
    }
  ],

  // LEVEL 4 (Children of Government Hospital)
  'mock-gov-hospital': [
    {
      id: 'mock-medical-service',
      name: 'চিকিৎসা সেৱা', // Medical Service
      hasChildren: true,
      container: true,
      other: false,
      kind: 'CATEGORY',
      systemCode: 'MEDICAL_SERVICE'
    }
  ],

  // LEVEL 5 (Children of Medical Service - LEAF NODES)
  'mock-medical-service': [
    {
      id: 'mock-doctor-unavailable',
      name: 'ডাক্টৰ উপলব্ধ নহয়', // Doctor unavailable
      hasChildren: false,
      container: false,
      other: false,
      kind: 'PROBLEM',
      systemCode: 'DOC_UNAVAILABLE'
    },
    {
      id: 'mock-medicine-unavailable',
      name: 'ঔষধ উপলব্ধ নাই', // Medicine unavailable
      hasChildren: false,
      container: false,
      other: false,
      kind: 'PROBLEM',
      systemCode: 'MED_UNAVAILABLE'
    }
  ]
};
