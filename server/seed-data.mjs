/**
 * Seed data script for Blood Donation Network - Albania
 * Seeds 40+ real Albanian hospitals, 200 donors, 50 patients, 60 emergency requests
 */
import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("DATABASE_URL not set");
  process.exit(1);
}

const connection = await mysql.createConnection(DATABASE_URL);

// ─── REAL ALBANIAN HOSPITALS ─────────────────────────────────────────────────
const albanianHospitals = [
  { name: "Qendra Spitalore Universitare Nënë Tereza", city: "Tiranë", address: "Rruga e Dibrës, Tiranë", phone: "+355 4 234 9108", lat: 41.3275, lng: 19.8187, hours: "24/7", status: "normal" },
  { name: "Spitali Universitar i Traumës", city: "Tiranë", address: "Rruga e Dibres 370, Tiranë", phone: "+355 4 236 2627", lat: 41.3301, lng: 19.8225, hours: "24/7", status: "busy" },
  { name: "Spitali Universitar Shefqet Ndroqi", city: "Tiranë", address: "Rruga Shefqet Ndroqi, Tiranë", phone: "+355 4 234 8901", lat: 41.3450, lng: 19.7950, hours: "08:00-20:00", status: "normal" },
  { name: "Spitali Amerikan 2", city: "Tiranë", address: "Rruga Lord Bajron, Tiranë", phone: "+355 4 223 5755", lat: 41.3195, lng: 19.8150, hours: "24/7", status: "normal" },
  { name: "Spitali Hygeia", city: "Tiranë", address: "Rruga Themistokli Gërmenji, Tiranë", phone: "+355 4 239 0000", lat: 41.3220, lng: 19.8080, hours: "24/7", status: "normal" },
  { name: "Spitali Rajonal Durrës", city: "Durrës", address: "Lagjja 1, Durrës", phone: "+355 52 222 297", lat: 41.3246, lng: 19.4565, hours: "24/7", status: "critical" },
  { name: "Spitali Rajonal Vlorë", city: "Vlorë", address: "Lagjja Pavarësia, Vlorë", phone: "+355 33 222 615", lat: 40.4607, lng: 19.4912, hours: "24/7", status: "normal" },
  { name: "Spitali Rajonal Shkodër", city: "Shkodër", address: "Rruga 13 Dhjetori, Shkodër", phone: "+355 22 242 641", lat: 42.0693, lng: 19.5126, hours: "24/7", status: "busy" },
  { name: "Spitali Rajonal Elbasan", city: "Elbasan", address: "Lagjja Kongresi i Elbasanit, Elbasan", phone: "+355 54 252 297", lat: 41.1125, lng: 20.0822, hours: "24/7", status: "normal" },
  { name: "Spitali Rajonal Korçë", city: "Korçë", address: "Bulevardi Republika, Korçë", phone: "+355 82 242 615", lat: 40.6186, lng: 20.7808, hours: "24/7", status: "normal" },
  { name: "Spitali Rajonal Fier", city: "Fier", address: "Lagjja Kastriot, Fier", phone: "+355 34 222 297", lat: 40.7239, lng: 19.5563, hours: "24/7", status: "critical" },
  { name: "Spitali Rajonal Berat", city: "Berat", address: "Lagjja 30 Vjetori, Berat", phone: "+355 32 232 297", lat: 40.7058, lng: 19.9522, hours: "24/7", status: "normal" },
  { name: "Spitali Rajonal Lushnjë", city: "Lushnjë", address: "Rruga Kongresi i Lushnjës, Lushnjë", phone: "+355 35 222 297", lat: 40.9419, lng: 19.7050, hours: "08:00-20:00", status: "normal" },
  { name: "Spitali Rajonal Gjirokastër", city: "Gjirokastër", address: "Lagjja 18 Shtatori, Gjirokastër", phone: "+355 84 263 297", lat: 40.0758, lng: 20.1389, hours: "24/7", status: "normal" },
  { name: "Spitali Rajonal Sarandë", city: "Sarandë", address: "Rruga Flamurit, Sarandë", phone: "+355 85 222 297", lat: 39.8661, lng: 20.0050, hours: "08:00-22:00", status: "busy" },
  { name: "Spitali Rajonal Lezhë", city: "Lezhë", address: "Lagjja Besëlidhja, Lezhë", phone: "+355 21 522 297", lat: 41.7836, lng: 19.6436, hours: "24/7", status: "normal" },
  { name: "Spitali Rajonal Kavajë", city: "Kavajë", address: "Rruga Kryesore, Kavajë", phone: "+355 55 222 297", lat: 41.1856, lng: 19.5569, hours: "08:00-20:00", status: "normal" },
  { name: "Spitali Rajonal Pogradec", city: "Pogradec", address: "Bulevardi Rreshit Çollaku, Pogradec", phone: "+355 83 222 297", lat: 40.9025, lng: 20.6525, hours: "24/7", status: "normal" },
  { name: "Spitali Rajonal Kukës", city: "Kukës", address: "Lagjja Nr. 5, Kukës", phone: "+355 24 222 297", lat: 42.0767, lng: 20.4228, hours: "24/7", status: "critical" },
  { name: "Spitali i Përgjithshëm Dibër", city: "Peshkopi", address: "Rruga Kryesore, Peshkopi", phone: "+355 21 822 297", lat: 41.5139, lng: 20.4317, hours: "08:00-20:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Bulqizë", city: "Bulqizë", address: "Lagjja Minatorë, Bulqizë", phone: "+355 21 922 297", lat: 41.4917, lng: 20.2219, hours: "08:00-18:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Librazhd", city: "Librazhd", address: "Rruga Kryesore, Librazhd", phone: "+355 51 422 297", lat: 41.1800, lng: 20.3178, hours: "08:00-18:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Gramsh", city: "Gramsh", address: "Lagjja Kala, Gramsh", phone: "+355 51 322 297", lat: 40.8697, lng: 20.1847, hours: "08:00-18:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Përmet", city: "Përmet", address: "Rruga Asim Zeneli, Përmet", phone: "+355 81 322 297", lat: 40.2336, lng: 20.3517, hours: "08:00-18:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Tepelenë", city: "Tepelenë", address: "Lagjja 5 Maji, Tepelenë", phone: "+355 81 222 297", lat: 40.2958, lng: 20.0192, hours: "08:00-18:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Krujë", city: "Krujë", address: "Rruga Skënderbeu, Krujë", phone: "+355 51 122 297", lat: 41.5089, lng: 19.7928, hours: "08:00-20:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Mat", city: "Burrel", address: "Rruga Kryesore, Burrel", phone: "+355 21 622 297", lat: 41.6103, lng: 20.0089, hours: "08:00-18:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Mirditë", city: "Rrëshen", address: "Lagjja Qendër, Rrëshen", phone: "+355 21 322 297", lat: 41.7678, lng: 19.8750, hours: "08:00-18:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Has", city: "Has", address: "Rruga Kryesore, Has", phone: "+355 24 322 297", lat: 42.1333, lng: 20.2667, hours: "08:00-16:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Tropojë", city: "Bajzë", address: "Lagjja Qendër, Bajzë", phone: "+355 21 422 297", lat: 42.3917, lng: 20.1667, hours: "08:00-18:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Pukë", city: "Pukë", address: "Rruga Kryesore, Pukë", phone: "+355 21 222 297", lat: 42.0444, lng: 19.8972, hours: "08:00-16:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Skrapar", city: "Çorovodë", address: "Rruga Kryesore, Çorovodë", phone: "+355 32 422 297", lat: 40.5042, lng: 20.2269, hours: "08:00-16:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Devoll", city: "Bilisht", address: "Rruga Kryesore, Bilisht", phone: "+355 82 322 297", lat: 40.6267, lng: 21.0000, hours: "08:00-18:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Kolonjë", city: "Ersekë", address: "Rruga Kryesore, Ersekë", phone: "+355 82 422 297", lat: 40.3375, lng: 20.6792, hours: "08:00-16:00", status: "normal" },
  { name: "Spitali Obstetrik-Gjinekologjik Koço Gliozheni", city: "Tiranë", address: "Rruga Koço Gliozheni, Tiranë", phone: "+355 4 234 8765", lat: 41.3280, lng: 19.8210, hours: "24/7", status: "normal" },
  { name: "Spitali Universitar i Fëmijëve", city: "Tiranë", address: "Rruga e Dibrës, Tiranë", phone: "+355 4 234 8900", lat: 41.3290, lng: 19.8195, hours: "24/7", status: "busy" },
  { name: "Klinika German-Albanian", city: "Tiranë", address: "Rruga Kavajës, Tiranë", phone: "+355 4 225 8000", lat: 41.3180, lng: 19.8020, hours: "08:00-22:00", status: "normal" },
  { name: "Spitali Memorial Fier", city: "Fier", address: "Rruga Brigada IX, Fier", phone: "+355 34 225 000", lat: 40.7200, lng: 19.5530, hours: "24/7", status: "normal" },
  { name: "Spitali i Përgjithshëm Mallakastër", city: "Ballsh", address: "Rruga Kryesore, Ballsh", phone: "+355 34 322 297", lat: 40.5992, lng: 19.7228, hours: "08:00-16:00", status: "normal" },
  { name: "Spitali i Përgjithshëm Kuçovë", city: "Kuçovë", address: "Lagjja Qendër, Kuçovë", phone: "+355 32 522 297", lat: 40.8000, lng: 19.9167, hours: "08:00-18:00", status: "normal" },
  { name: "Salus Hospital", city: "Tiranë", address: "Rruga Andon Zako Çajupi, Tiranë", phone: "+355 4 240 0000", lat: 41.3150, lng: 19.8250, hours: "24/7", status: "normal" },
  { name: "Medical Center Albania", city: "Tiranë", address: "Bulevardi Zogu I, Tiranë", phone: "+355 4 222 3456", lat: 41.3260, lng: 19.8140, hours: "08:00-22:00", status: "normal" },
];

const firstNamesMale = ["Arben", "Besnik", "Dritan", "Erion", "Fatmir", "Genti", "Ilir", "Klajdi", "Luan", "Marin", "Nard", "Olsi", "Petrit", "Qemal", "Redi", "Sokol", "Taulant", "Visar", "Xhevat", "Ylli", "Zamir", "Alban", "Bledar", "Dorian", "Edmond", "Flamur", "Hasan", "Artan", "Bujar", "Endrit"];
const firstNamesFemale = ["Albana", "Besa", "Drita", "Elona", "Flora", "Gentiana", "Hana", "Ilda", "Jeta", "Klea", "Lira", "Mirela", "Nora", "Ornela", "Pranvera", "Rezarta", "Sara", "Teuta", "Vjollca", "Yllka", "Zamira", "Anila", "Brunilda", "Denisa", "Erjona", "Flutura", "Greta", "Alma", "Bora", "Dafina"];
const lastNames = ["Hoxha", "Shehu", "Dervishi", "Kola", "Basha", "Leka", "Mema", "Duka", "Topi", "Rama", "Berisha", "Nano", "Meta", "Ceka", "Daci", "Elezi", "Frashëri", "Gjika", "Hysa", "Islami", "Jorgji", "Karaj", "Lleshi", "Murati", "Ndreu", "Osmani", "Prifti", "Qosja", "Rexha", "Shala"];
const cities = ["Tiranë", "Durrës", "Vlorë", "Shkodër", "Elbasan", "Korçë", "Fier", "Berat", "Lushnjë", "Gjirokastër", "Sarandë", "Lezhë", "Kavajë", "Pogradec", "Kukës"];
const bloodGroups = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];
const bloodGroupWeights = [0.35, 0.06, 0.28, 0.06, 0.15, 0.02, 0.06, 0.02];

function weightedRandom(items, weights) {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) { r -= weights[i]; if (r <= 0) return items[i]; }
  return items[items.length - 1];
}
function randomItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randomDate(start, end) { return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())); }

const cityCoords = {
  "Tiranë": { lat: 41.3275, lng: 19.8187 }, "Durrës": { lat: 41.3246, lng: 19.4565 },
  "Vlorë": { lat: 40.4607, lng: 19.4912 }, "Shkodër": { lat: 42.0693, lng: 19.5126 },
  "Elbasan": { lat: 41.1125, lng: 20.0822 }, "Korçë": { lat: 40.6186, lng: 20.7808 },
  "Fier": { lat: 40.7239, lng: 19.5563 }, "Berat": { lat: 40.7058, lng: 19.9522 },
  "Lushnjë": { lat: 40.9419, lng: 19.7050 }, "Gjirokastër": { lat: 40.0758, lng: 20.1389 },
  "Sarandë": { lat: 39.8661, lng: 20.0050 }, "Lezhë": { lat: 41.7836, lng: 19.6436 },
  "Kavajë": { lat: 41.1856, lng: 19.5569 }, "Pogradec": { lat: 40.9025, lng: 20.6525 },
  "Kukës": { lat: 42.0767, lng: 20.4228 },
};

async function seed() {
  console.log("🌱 Starting database seed for Albania...\n");

  // Clear existing seed data
  console.log("🗑️  Clearing existing seed data...");
  await connection.execute("SET FOREIGN_KEY_CHECKS = 0");
  await connection.execute("DELETE FROM notifications WHERE userId IN (SELECT id FROM users WHERE openId LIKE 'seed_%')");
  await connection.execute("DELETE FROM messages WHERE senderId IN (SELECT id FROM users WHERE openId LIKE 'seed_%')");
  await connection.execute("DELETE FROM adminLogs WHERE adminId IN (SELECT id FROM users WHERE openId LIKE 'seed_%')");
  await connection.execute("DELETE FROM donations WHERE donorId IN (SELECT id FROM donors WHERE userId IN (SELECT id FROM users WHERE openId LIKE 'seed_%'))");
  await connection.execute("DELETE FROM bloodInventory WHERE hospitalId IN (SELECT id FROM hospitals WHERE userId IN (SELECT id FROM users WHERE openId LIKE 'seed_%'))");
  await connection.execute("DELETE FROM emergencyRequests WHERE patientId IN (SELECT id FROM patients WHERE userId IN (SELECT id FROM users WHERE openId LIKE 'seed_%'))");
  await connection.execute("DELETE FROM donors WHERE userId IN (SELECT id FROM users WHERE openId LIKE 'seed_%')");
  await connection.execute("DELETE FROM hospitals WHERE userId IN (SELECT id FROM users WHERE openId LIKE 'seed_%')");
  await connection.execute("DELETE FROM patients WHERE userId IN (SELECT id FROM users WHERE openId LIKE 'seed_%')");
  await connection.execute("DELETE FROM users WHERE openId LIKE 'seed_%'");
  await connection.execute("SET FOREIGN_KEY_CHECKS = 1");

  // ─── SEED HOSPITALS ──────────────────────────────────────────────────────────
  console.log("🏥 Seeding hospitals...");
  const hospitalIds = [];

  for (let i = 0; i < albanianHospitals.length; i++) {
    const h = albanianHospitals[i];
    const openId = `seed_hospital_${i + 1}`;
    
    await connection.execute(
      `INSERT INTO users (openId, name, email, phone, role, isVerified, isActive, lastSignedIn) VALUES (?, ?, ?, ?, 'hospital', true, true, NOW())`,
      [openId, h.name, `hospital${i + 1}@bloodnet.al`, h.phone]
    );
    const [userRows] = await connection.execute("SELECT id FROM users WHERE openId = ?", [openId]);
    const userId = userRows[0].id;

    await connection.execute(
      `INSERT INTO hospitals (userId, hospitalName, address, city, phone, latitude, longitude, bloodBankHours, emergencyStatus, isApproved, emergencyHotline, contactPerson) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, true, ?, ?)`,
      [userId, h.name, h.address, h.city, h.phone, h.lat, h.lng, h.hours, h.status, h.phone, `Dr. ${randomItem(lastNames)}`]
    );
    const [hospRows] = await connection.execute("SELECT id FROM hospitals WHERE userId = ?", [userId]);
    hospitalIds.push(hospRows[0].id);
  }
  console.log(`   ✅ Seeded ${albanianHospitals.length} hospitals`);

  // ─── SEED BLOOD INVENTORY ──────────────────────────────────────────────────
  console.log("🩸 Seeding blood inventory...");
  for (const hospitalId of hospitalIds) {
    for (const bg of bloodGroups) {
      await connection.execute(
        `INSERT INTO bloodInventory (hospitalId, bloodGroup, unitsAvailable, unitsMinimum) VALUES (?, ?, ?, ?)`,
        [hospitalId, bg, randomInt(0, 50), randomInt(3, 10)]
      );
    }
  }
  console.log(`   ✅ Seeded blood inventory for all hospitals`);

  // ─── SEED DONORS ───────────────────────────────────────────────────────────
  console.log("👤 Seeding donors...");
  const donorIds = [];
  const donorUserIds = [];

  for (let i = 0; i < 200; i++) {
    const isMale = Math.random() > 0.4;
    const firstName = isMale ? randomItem(firstNamesMale) : randomItem(firstNamesFemale);
    const lastName = randomItem(lastNames);
    const city = randomItem(cities);
    const coords = cityCoords[city];
    const openId = `seed_donor_${i + 1}`;
    const bloodGroup = weightedRandom(bloodGroups, bloodGroupWeights);
    const age = randomInt(18, 65);
    const gender = isMale ? "male" : "female";
    const weight = isMale ? randomInt(60, 100) : randomInt(50, 85);
    const height = isMale ? randomInt(165, 195) : randomInt(155, 180);
    const totalDonations = randomInt(0, 25);
    const isAvailable = Math.random() > 0.3;
    const eligibility = Math.random() > 0.2 ? "eligible" : (Math.random() > 0.5 ? "pendingReview" : "ineligible");

    await connection.execute(
      `INSERT INTO users (openId, name, email, phone, role, isVerified, isActive, lastSignedIn) VALUES (?, ?, ?, ?, 'donor', ?, true, ?)`,
      [openId, `${firstName} ${lastName}`, `donor${i + 1}@bloodnet.al`, `+355 ${randomInt(60, 69)} ${randomInt(100, 999)} ${randomInt(1000, 9999)}`, eligibility === "eligible", randomDate(new Date("2025-01-01"), new Date())]
    );
    const [userRows] = await connection.execute("SELECT id FROM users WHERE openId = ?", [openId]);
    const userId = userRows[0].id;
    donorUserIds.push(userId);

    const lat = coords.lat + (Math.random() - 0.5) * 0.1;
    const lng = coords.lng + (Math.random() - 0.5) * 0.1;
    const lastDonation = totalDonations > 0 ? randomDate(new Date("2024-06-01"), new Date()) : null;

    await connection.execute(
      `INSERT INTO donors (userId, bloodGroup, isAvailable, lastDonationDate, latitude, longitude, city, address, totalDonations, age, weight, height, gender, hasDiabetes, hasHeartDisease, hasHIV, hasHepatitis, hasMalaria, recentSurgery, recentTattoo, smokingStatus, alcoholUse, pregnancyStatus, donorEligibilityStatus, hemoglobinLevel, bloodPressureSystolic, bloodPressureDiastolic) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId, bloodGroup, isAvailable, lastDonation, lat, lng, city,
        `Rruga ${randomItem(lastNames)}, Nr. ${randomInt(1, 100)}, ${city}`,
        totalDonations, age, weight, height, gender,
        Math.random() < 0.05, Math.random() < 0.03, false, Math.random() < 0.02, false,
        Math.random() < 0.05, Math.random() < 0.1,
        randomItem(["never", "never", "never", "former", "current"]),
        randomItem(["none", "none", "occasional", "regular"]),
        gender === "female" ? randomItem(["notPregnant", "notPregnant", "notPregnant", "notApplicable"]) : "notApplicable",
        eligibility,
        (randomInt(120, 170) / 10).toFixed(1),
        randomInt(100, 140),
        randomInt(60, 90)
      ]
    );
    const [donorRows] = await connection.execute("SELECT id FROM donors WHERE userId = ?", [userId]);
    donorIds.push(donorRows[0].id);
  }
  console.log(`   ✅ Seeded 200 donors`);

  // ─── SEED PATIENTS ─────────────────────────────────────────────────────────
  console.log("🤒 Seeding patients...");
  const patientIds = [];

  for (let i = 0; i < 50; i++) {
    const isMale = Math.random() > 0.5;
    const firstName = isMale ? randomItem(firstNamesMale) : randomItem(firstNamesFemale);
    const lastName = randomItem(lastNames);
    const openId = `seed_patient_${i + 1}`;
    const bloodGroup = weightedRandom(bloodGroups, bloodGroupWeights);

    await connection.execute(
      `INSERT INTO users (openId, name, email, phone, role, isVerified, isActive, lastSignedIn) VALUES (?, ?, ?, ?, 'patient', true, true, ?)`,
      [openId, `${firstName} ${lastName}`, `patient${i + 1}@bloodnet.al`, `+355 ${randomInt(60, 69)} ${randomInt(100, 999)} ${randomInt(1000, 9999)}`, randomDate(new Date("2025-01-01"), new Date())]
    );
    const [userRows] = await connection.execute("SELECT id FROM users WHERE openId = ?", [openId]);
    const userId = userRows[0].id;

    await connection.execute(
      `INSERT INTO patients (userId, bloodGroup, medicalHistory) VALUES (?, ?, ?)`,
      [userId, bloodGroup, randomItem(["None", "Anemia", "Thalassemia", "Previous transfusion", "Surgery recovery", "Accident trauma"])]
    );
    const [patientRows] = await connection.execute("SELECT id FROM patients WHERE userId = ?", [userId]);
    patientIds.push(patientRows[0].id);
  }
  console.log(`   ✅ Seeded 50 patients`);

  // ─── SEED EMERGENCY REQUESTS ───────────────────────────────────────────────
  console.log("🚨 Seeding emergency requests...");
  for (let i = 0; i < 60; i++) {
    const patientId = randomItem(patientIds);
    const hospitalIdx = randomInt(0, hospitalIds.length - 1);
    const hospitalId = hospitalIds[hospitalIdx];
    const hospital = albanianHospitals[hospitalIdx];
    const status = i < 15 ? randomItem(["pending", "approved", "in_progress"]) : randomItem(["pending", "approved", "in_progress", "completed", "cancelled"]);
    const urgency = randomItem(["low", "medium", "high", "critical"]);

    await connection.execute(
      `INSERT INTO emergencyRequests (patientId, hospitalId, bloodGroup, unitsNeeded, urgencyLevel, status, latitude, longitude, description, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        patientId, hospitalId, weightedRandom(bloodGroups, bloodGroupWeights),
        randomInt(1, 6), urgency, status,
        hospital.lat + (Math.random() - 0.5) * 0.01,
        hospital.lng + (Math.random() - 0.5) * 0.01,
        randomItem([
          "Urgent blood needed for surgery",
          "Accident victim needs immediate transfusion",
          "Post-operative blood replacement",
          "Chronic condition requiring regular transfusion",
          "Emergency cesarean section",
          "Severe hemorrhage from trauma",
          "Cancer patient needs platelets",
          "Dialysis patient blood requirement"
        ]),
        randomDate(new Date("2025-10-01"), new Date())
      ]
    );
  }
  console.log(`   ✅ Seeded 60 emergency requests`);

  // ─── SEED DONATIONS ────────────────────────────────────────────────────────
  console.log("💉 Seeding donations...");
  for (let i = 0; i < 120; i++) {
    const donorId = randomItem(donorIds);
    const hospitalId = randomItem(hospitalIds);
    const status = randomItem(["completed", "completed", "completed", "scheduled", "cancelled"]);
    const donationDate = randomDate(new Date("2025-01-01"), new Date());

    await connection.execute(
      `INSERT INTO donations (donorId, hospitalId, bloodGroup, unitsCollected, status, donationDate, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [donorId, hospitalId, weightedRandom(bloodGroups, bloodGroupWeights), randomInt(1, 2), status, donationDate, donationDate]
    );
  }
  console.log(`   ✅ Seeded 120 donations`);

  // ─── SEED NOTIFICATIONS ────────────────────────────────────────────────────
  console.log("🔔 Seeding notifications...");
  const allUserIds = [...donorUserIds.slice(0, 20)];
  for (let i = 0; i < 30; i++) {
    const userId = randomItem(allUserIds);
    const type = randomItem(["emergency", "donation", "verdict", "system"]);
    const titles = { emergency: "Urgent Blood Request Nearby", donation: "Donation Confirmed", verdict: "Medical Review Complete", system: "System Update" };
    const msgs = { emergency: "A critical blood request has been posted near your location.", donation: "Your recent blood donation has been successfully processed.", verdict: "Your donor eligibility review has been completed.", system: "The platform has been updated with new features." };

    await connection.execute(
      `INSERT INTO notifications (userId, title, message, type, isRead, createdAt) VALUES (?, ?, ?, ?, ?, ?)`,
      [userId, titles[type], msgs[type], type, Math.random() > 0.5, randomDate(new Date("2025-11-01"), new Date())]
    );
  }
  console.log(`   ✅ Seeded 30 notifications`);

  // ─── SEED ADMIN ────────────────────────────────────────────────────────────
  console.log("👑 Seeding admin user...");
  await connection.execute(
    `INSERT INTO users (openId, name, email, role, isVerified, isActive, lastSignedIn) VALUES ('seed_admin_1', 'Admin', 'admin@bloodnet.al', 'admin', true, true, NOW()) ON DUPLICATE KEY UPDATE name='Admin'`
  );
  console.log(`   ✅ Seeded admin user`);

  console.log("\n✨ Database seeding complete!");
  console.log(`   📊 Summary:`);
  console.log(`   - ${albanianHospitals.length} Albanian hospitals`);
  console.log(`   - 200 donors across 15 cities`);
  console.log(`   - 50 patients`);
  console.log(`   - 60 emergency requests`);
  console.log(`   - 120 donations`);
  console.log(`   - ${albanianHospitals.length * 8} blood inventory records`);
  console.log(`   - 30 notifications`);

  await connection.end();
}

seed().catch(err => { console.error("Seed failed:", err); process.exit(1); });
