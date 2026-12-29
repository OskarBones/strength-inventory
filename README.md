# strength inventory
**Web application for finding and comparing gyms based on facilites, memberships and opening hours.**

## Status
Preview release is [LIVE](https://official--strength-inventory--dlwys4lx2t96.code.run) and under development.

## Current features
- Get a list of gyms by city and sort them by distance to a district within that city
- Conveniently browse facilities, memberships and opening hours of gyms without ever leaving the list
- Responsive design ensures a good experience on all screen sizes
- Light and Dark Mode available
- Experimental Icon Mode that covers most of the site
- For admins: Comprehensive admin panel facilitates all database operations

## Stack
Frontend: **React** with **TanStack Router** and **TanStack Query**. All designs are hand-made using **tailwindcss**.

Backend: **Express** with **Sequelize** for ORM

Runtime validation and type definitions: **Zod**

Prioritized database: **PostgreSQL** (Postgres-specific implementations are avoided to keep things as plug-and-play as possible with other databases. Sequelize, according to its docs, is compatible with several others.)

## Applied principles
- [HTML-Attribute-Ordering-Standard](https://github.com/lakhbawa/HTML-Attribute-Ordering-Standard/tree/main)
- [Concentric ordering](https://github.com/brandon-rhodes/Concentric-CSS/blob/master/style3.css) of tailwindcss classes
- Screen widths down to 360px accommodated
- Patches turn into minor releases if something new is added for the end-user, and major releases represent significant milestones
- The English language, metric units and international/EU links take precedence until internationalization is implemented

## Towards v2
strength inventory was born in August 2025 as a university course project with v1.0.0 of July 2026 being the submitted version. Solid foundations were laid, but the available development time was insufficient for making an application that was able to provide measurable real-world value. v2 is set to create such potential by making the database of gyms scalable in practice and presenting information in a digestible way. 

Here's how I currently see the main parts of the roadmap shaping up:
Q1/2027 – Continue working on essential data models and rebuild frontend filters from the ground-up
Q2/2027 – Start populating the database and keep updating the source code based on lessons learned
Q3/2027 – v2 release

All in all, I'm expecting v2 to be a useful prototype that clearly displays the vision I have for this application.

-Oskar