import React from 'react';

// Using any or React.ElementType is safer when consuming Lucide from CDN in this environment
export type IconType = React.ElementType;

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  Icon: IconType;
}

export interface ProjectStat {
  label: string;
  value: string;
}

export interface ProjectTestimonial {
  text: string;
  author: string;
  role: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  description?: string;
  client?: string;
  year?: string;
  services?: string[];
  challenge?: string;
  solution?: string;
  gallery?: string[];
  stats?: ProjectStat[];
  testimonial?: ProjectTestimonial;
}

export interface Testimonial {
  text: string;
  author: string;
  role: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: React.ReactNode;
  date: string;
  author: string;
  authorRole: string;
  category: string;
  imageUrl: string;
  readTime: string;
  tags?: string[];
}