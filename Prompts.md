# Prompts.md — AI Transparency & Development Log

## Project: Aura Enterprise Engine

### Author: Manisha Kumari | Prodesk IT

---

## AI-Assisted Development Documentation

This document provides a transparent record of AI-assisted contributions used during the development of this project.

### 1. System Architecture & Project Planning

**AI Tool Used:** AI Coding Assistant
**Objective:** Designing the initial project architecture, defining the folder structure, and selecting the technology stack.

**Implementation Details:**
The planning phase focused on creating a scalable full-stack architecture using the Next.js App Router. The App Router was selected over the traditional Pages Router because of its improved support for Server Components, cleaner API route organization, and better scalability for enterprise applications.

MongoDB Atlas was selected as the primary database solution alongside Mongoose ORM due to its flexible schema model and strong aggregation framework support required for analytics and reporting features.

**Key Learnings:**

- App Router simplifies separation between server and client logic.
- Server Components improve performance by reducing unnecessary client-side rendering.
- MongoDB aggregation pipelines are highly effective for analytical workloads.

---

### 2. Analytics Aggregation Pipeline

**AI Tool Used:** AI Coding Assistant
**Objective:** Designing optimized MongoDB aggregation queries for analytics endpoints.

**Problem Statement:**
The analytics module required:

- Total inventory valuation (`price × quantity`)
- Category-wise inventory statistics
- Restock priority identification
- All analytics generated efficiently within API responses

**Implementation Details:**
The solution used MongoDB aggregation pipelines with `$group`, `$sum`, and `$multiply` operators. Instead of building a single extremely complex pipeline, multiple focused aggregation queries were executed concurrently using `Promise.all()` to improve maintainability and performance.

**Key Learnings:**

- Parallel aggregation queries are often more efficient and easier to maintain than deeply nested pipelines.
- MongoDB’s `$multiply` operator simplifies valuation calculations directly at the database layer.
- Aggregation pipelines reduce unnecessary application-side processing.

---

### 3. Debounced Search Optimization

**AI Tool Used:** AI Coding Assistant
**Objective:** Implementing optimized search functionality using a reusable React debounce hook.

**Implementation Details:**
A custom `useDebounce` hook was implemented using `useEffect` and `setTimeout` to delay API requests until the user stops typing for 500 milliseconds. Cleanup functions were added to prevent stale updates and unnecessary re-renders.

The debounced value was connected directly to the data-fetching layer instead of the input state itself, reducing API request frequency significantly.

**Key Learnings:**

- Debouncing prevents excessive API calls and improves frontend performance.
- Proper cleanup inside `useEffect` avoids memory leaks and stale closures.
- Separating input state from fetch state creates cleaner component architecture.

---

### 4. Server-Side Pagination System

**AI Tool Used:** AI Coding Assistant
**Objective:** Building scalable server-side pagination for large datasets.

**Implementation Details:**
Pagination was implemented using MongoDB’s `skip()` and `limit()` methods. To reduce response latency, `find()` and `countDocuments()` operations were executed concurrently using `Promise.all()`.

Additional safeguards included:

- Page number validation
- Limit clamping
- Default fallback values
- Invalid query handling

**Key Learnings:**

- Parallel database operations reduce total API response time.
- Input validation is critical for preventing performance abuse.
- Server-side pagination scales significantly better than client-side pagination for large datasets.

---

### 5. CSV Export Functionality

**AI Tool Used:** AI Coding Assistant
**Objective:** Implementing client-side CSV export without server processing.

**Implementation Details:**
CSV files were generated directly in the browser using the Blob API and `URL.createObjectURL()`. Special handling was added for escaping commas, quotes, and multiline text to maintain CSV format integrity.

This approach eliminated unnecessary backend processing and reduced server load.

**Key Learnings:**

- Client-side file generation improves scalability by reducing server overhead.
- Blob APIs provide efficient browser-based file creation.
- Proper CSV escaping is essential for spreadsheet compatibility.

---

### 6. Large-Scale Data Seeding Strategy

**AI Tool Used:** AI Coding Assistant
**Objective:** Generating realistic large-scale demo data for testing and analytics.

**Implementation Details:**
Faker.js was used to generate 50,000 realistic inventory records with category-specific naming conventions. Data insertion was performed using batched `insertMany()` operations in chunks of 5,000 documents to avoid memory spikes and MongoDB timeout issues.

**Key Learnings:**

- Batch insertion significantly improves seeding performance.
- Large inserts should be chunked to prevent database instability.
- Realistic demo data improves testing quality and presentation value.

---

_This document will continue to evolve alongside project development and future AI-assisted implementations._
