# Blood Donation Network - Complete Overhaul

## Phase 1: Schema Updates + Migrations + DB Functions
- [x] Add donor health fields to schema (age, weight, height, gender, hemoglobin, BP, conditions, lifestyle)
- [x] Add doctor verdict fields (donorEligibilityStatus, doctorVerdict, doctorVerdictAt, doctorId)
- [x] Generate migration SQL and apply via webdev_execute_sql
- [ ] Update server/db.ts with new query helpers for health profile and verdicts
## Phase 2: Albania Hospital Seed Data
- [x] Research and compile 40+ real Albanian hospitals with addresses
- [x] Create seed-data.mjs with hospital geocoding using Manus Forge proxy
- [x] Seed 200+ donors with Albanian names, cities, and realistic health profiles
- [x] Seed 50+ patients with emergency requests
- [x] Seed blood inventory for all hospitals
- [x] Seed donation history and notifications+ donation records
- [ ] Seed 20+ notifications

## Phase 3: Hospital Directory with Interactive Map
- [ ] Full interactive Google Map filling 60% of screen
- [ ] Clickable markers with info windows (name, address, phone, blood types, emergency status)
- [ ] Color-coded markers (red=critical, orange=low, green=adequate)
- [ ] Sidebar list synced with map (click pans/zooms)
- [ ] Real-time search bar filtering both list and markers
- [ ] Filter by city dropdown
- [ ] Filter by available blood type
- [ ] "Get Directions" button opening Google Maps

## Phase 4: Donor Health Profile Registration
- [ ] Multi-step form at /register/donor
- [ ] Step 1: Personal Info (name, age, gender, weight, height, phone, city, address)
- [ ] Step 2: Blood & Medical (blood type visual UI, last donation, hemoglobin, BP)
- [ ] Step 3: Medical History (conditions checkboxes)
- [ ] Step 4: Lifestyle (smoking, alcohol, medications, pregnancy)
- [ ] Step 5: Review & Submit with edit capability
- [ ] Set status to pendingReview after submission
- [ ] Show "Under Medical Review" badge on dashboard

## Phase 5: Doctor Verdict System
- [ ] Hospital Dashboard "Donor Review Queue" tab
- [ ] Medical card UI showing all donor health details
- [ ] Approve/Reject/Request More Info actions
- [ ] Doctor verdict text field
- [ ] tRPC endpoints: donor.submitForReview, hospital.getDonorReviewQueue, hospital.submitDonorVerdict
- [ ] "Medically Verified" badge on approved donor profiles
- [ ] In-app notification when verdict is submitted

## Phase 6: Donor Dashboard Overhaul
- [ ] Health Profile Card with all medical details and edit button
- [ ] Donation Impact Stats (total donations, lives saved, badges)
- [ ] Nearby Emergencies Panel with real map widget
- [ ] Donation History Timeline (visual timeline)
- [ ] Availability Toggle with geo-location
- [ ] Badges & Achievements system
- [ ] Upcoming Appointments
- [ ] Blood Type Compatibility Guide (interactive chart)

## Phase 7: Homepage Redesign
- [ ] Animated hero with pulsing blood drop and count-up stats
- [ ] Live stats ticker from DB (active emergencies, donors online, donations today)
- [ ] Interactive mini-map showing Albania with hospital markers
- [ ] Emergency alert banner for critical emergencies
- [ ] How it works 3-step animated infographic
- [ ] Blood type compatibility chart (interactive)
- [ ] Testimonials carousel
- [ ] "Donate Now" floating button for verified donors

## Phase 8: Admin Dashboard Completion
- [ ] Platform Stats from real DB counts
- [ ] User Management Table (paginated, with actions)
- [ ] Hospital Approval Queue
- [ ] Donor Eligibility Reviews
- [ ] Emergency Operations Center (map + list)
- [ ] Blood Inventory Overview (aggregate across hospitals)
- [ ] Analytics Charts: donations over time, demand vs supply, response time, user growth, geographic distribution

## Phase 9: Real-Time Notifications
- [ ] Notification bell in nav with unread count badge
- [ ] Dropdown with recent notifications on click
- [ ] Auto-poll every 60 seconds
- [ ] Distinct icons by type (emergency=red, donation=green, verdict=blue, system=gray)
- [ ] Mark as read on click
- [ ] "Mark all read" button

## Phase 10: Patient Dashboard Overhaul
- [ ] Blood Request Panel (easy form with urgency, units, hospital)
- [ ] Request History with status tracker
- [ ] Compatible Donors list (anonymized)
- [ ] Hospital Recommendations (nearest with stock for patient's blood type)

## Phase 11: Live Emergency Map with Real Data
- [ ] Load real hospitals from DB with blood inventory
- [ ] Load real available donors from DB
- [ ] Load real active emergency requests from DB
- [ ] Heatmap layer for donor concentration
- [ ] Real-time polling every 30 seconds
- [ ] "Report Emergency" button with modal
- [ ] Pulsing animation for critical emergencies
- [ ] Legend panel explaining marker colors/icons

## Phase 12: UI/UX Polish
- [ ] Shared Layout component with sidebar for authenticated users
- [ ] Consistent navigation across all pages
- [ ] Loading skeletons on every data-fetching page
- [ ] Error states with retry buttons
- [ ] Empty states with helpful CTAs
- [ ] All forms with react-hook-form + zod validation
- [ ] Responsive design (375px mobile)
- [ ] Dark mode working on every page

## Phase 13: Final Testing
- [ ] Write vitest tests for core features
- [ ] Verify all pages load without errors
- [ ] Verify mobile responsiveness
- [ ] Verify dark mode on all pages
- [ ] Create final checkpoint
