# Saloniq
Saloniq is an AI-powered, multi-tenant salon management SaaS platform that automates WhatsApp appointment booking, intelligent scheduling, real-time queue management, employee operations, POS billing and business analytics for businesses ranging from individual barbershops to multi-branch salon franchises.

# Saloniq

**Less Waiting. Smarter Salons.**

AI-powered salon management, intelligent appointment booking and business automation.

## Overview

Saloniq is a subscription-based, multi-tenant SaaS platform designed for individual rural barbershops, independent salons and corporate multi-branch franchises. It connects WhatsApp-based customer booking with business management, dynamic scheduling, real-time queues, employee operations, POS billing and analytics.

## Problem Statement

Customers often spend hours waiting at salons, especially on weekends. Traditional fixed-slot booking systems do not always reflect flexible shop hours, unpredictable breaks, varying service durations and walk-in demand.

Saloniq aims to minimize unnecessary waiting while allowing businesses to operate according to their own schedules.

## User Types

- **End customers:** Book and manage appointments through the salon's dedicated WhatsApp chatbot.
- **Business clients:** Subscription-paying tenants, including owners, administrators, managers and employees, with role-based access to business operations.

## Product Interfaces

| Interface | Purpose |
| --- | --- |
| WhatsApp chatbot | Customer booking, rescheduling, cancellation and queue tracking |
| Web application | Complete business management and administration |
| Mobile application | Business operations, employee workflows and quick availability controls |
| TV display | Public live token and queue information |

## Core Features

### Customer Booking

- Natural-language appointment booking through WhatsApp.
- Individual and group bookings for family, children and friends.
- Service, preferred stylist and available time selection.
- Automatic stylist assignment when no preference is specified.
- Booking confirmation, token numbers and estimated service times.
- Upcoming tokens, people ahead, cancellation and rescheduling.
- Appointment reminders and delay notifications.

### Walk-in and POS

- Shop-specific QR codes that open the WhatsApp chatbot.
- Assisted walk-in bookings by authorized staff.
- Support for customers without smartphones or mandatory customer accounts.
- Unified queue for remote, QR and POS bookings.
- Service billing and payment recording.

### Dynamic Shop Availability

- Open or close the shop immediately or schedule a time.
- Support flexible daily hours and recurring corporate schedules.
- Stop accepting new bookings while finishing the existing queue.
- Validate confirmed appointments before changing availability.

### Employee Management

- Employee profiles, roles, skills and service eligibility.
- Attendance, check-in, check-out, holidays and leave management.
- Flexible shifts and individual employee queues.
- Immediate or scheduled lunch and personal breaks.
- Breaks after the current service or existing queue.
- Start and complete services, with actual duration tracking.

### Service Management

- Tenant-defined service names, categories, prices and estimated durations.
- Haircuts, shaving, trimming, coloring, facials and other custom services.
- Combo services and multiple services per customer.
- Optional employee-specific duration overrides.
- Service availability controls and eligible employee assignment.

### Intelligent Scheduling and Queue Management

- Calculate slots from shop hours, staff availability, service duration and existing reservations.
- Prevent overlapping appointments and double bookings.
- Support sequential or parallel group appointments based on capacity.
- Recalculate estimated waiting times as services progress.
- Handle delays, cancellations, late arrivals and no-shows.
- Support authorized manual overrides with conflict checks.

### TV Queue Display

- Now-serving and upcoming token numbers.
- Stylist or chair information and estimated service times.
- Dedicated full-screen display with real-time updates.
- Planned support for casting or compatible TV browsers.
- Protect customer privacy by excluding names and phone numbers from public displays.

### AI and Automation

- Conversational booking assistant.
- Intelligent stylist assignment and scheduling assistance.
- Queue delay prediction and customer notifications.
- Service duration analysis and operational recommendations.
- Automation activity visibility and manual intervention.

AI interprets requests and initiates actions. The backend scheduling engine must validate availability, enforce business rules and confirm reservations reliably.

### Business Management and Analytics

- Dashboard with bookings, revenue and operational statistics.
- Customer profiles and visit history.
- Employee performance and service completion records.
- Peak-hour, waiting-time and service demand analytics.
- Branch management and tenant-specific configuration.
- Subscription management and role-based permissions.

## Conceptual Architecture

```mermaid
flowchart TD
    WA[WhatsApp chatbot] --> API[Shared backend]
    WEB[Web application] --> API
    MOB[Mobile application] --> API
    TV[TV queue display] --> API
    API --> AI[AI agents and automation]
    API --> CORE[Booking and availability engine]
    CORE --> DB[(Tenant-isolated data)]
    API --> DB
```

This is a conceptual architecture, not an implemented system design.

## Development Status

**Current phase: UI/UX and interactive frontend prototyping with static mock data.**

The initial goal is to design and validate complete user journeys before implementing production APIs, AI agents, WhatsApp integration or real-time synchronization.

### Development Roadmap

- [ ] Product requirements and screen specifications
- [ ] Design system and realistic mock datasets
- [ ] Web application UI
- [ ] Mobile application UI
- [ ] TV queue display UI
- [ ] WhatsApp conversation prototype
- [ ] Backend APIs, authentication and tenant isolation
- [ ] Scheduling, availability and queue engines
- [ ] Real-time synchronization
- [ ] AI agents and WhatsApp integration
- [ ] Subscription billing, security testing and deployment

## Proposed Technology Stack

| Layer | Candidate technology |
| --- | --- |
| Web | Next.js, TypeScript, Tailwind CSS, shadcn/ui |
| Mobile | React Native, Expo |
| State management | Zustand |
| Mock data | TypeScript fixtures and mock service layer |
| TV display | Responsive dedicated web route |
| Backend, database and AI | To be finalized |

The stack is provisional. Installation and execution instructions will be added after project initialization.

## Design Principles

- One configurable platform for all business sizes.
- WhatsApp-first customer experience.
- Accessible, simple operations for small and rural businesses.
- Reliable scheduling with human control over automation.
- Tenant isolation, role-based access and customer privacy.
- Realistic waiting-time estimates rather than guaranteed zero waiting.

## Open Product Decisions

- Advance booking when future shop hours are not confirmed.
- Late-arrival and no-show policies.
- Handling additional services that affect confirmed appointments.
- Subscription pricing and payment integrations.
- Final technology stack and deployment architecture.

---

**Saloniq — Less Waiting. Smarter Salons.**
