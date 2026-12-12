// Muscle Map 3D – rotatable body + detailed muscles + best exercises

const frontMuscles = [
  { name: "Upper Chest", desc: "Clavicular head of pectoralis major", exercise: "Incline Barbell / Dumbbell Press", x: 32, y: 18, w: 36, h: 7 },
  { name: "Mid Chest", desc: "Sternal head of pectoralis major", exercise: "Flat Bench Press", x: 30, y: 24, w: 40, h: 7 },
  { name: "Lower Chest", desc: "Lower pectoralis fibers", exercise: "Decline Press or Weighted Dips", x: 32, y: 30, w: 36, h: 5 },
  { name: "Front Delts", desc: "Anterior deltoid", exercise: "Overhead Press or Front Raises", x: 18, y: 14, w: 14, h: 8 },
  { name: "Front Delts", desc: "Anterior deltoid", exercise: "Overhead Press or Front Raises", x: 68, y: 14, w: 14, h: 8 },
  { name: "Side Delts", desc: "Lateral deltoid", exercise: "Lateral Raises", x: 12, y: 16, w: 10, h: 9 },
  { name: "Side Delts", desc: "Lateral deltoid", exercise: "Lateral Raises", x: 78, y: 16, w: 10, h: 9 },
  { name: "Biceps Long Head", desc: "Outer biceps (long head)", exercise: "Incline Dumbbell Curls", x: 14, y: 24, w: 11, h: 10 },
  { name: "Biceps Long Head", desc: "Outer biceps (long head)", exercise: "Incline Dumbbell Curls", x: 75, y: 24, w: 11, h: 10 },
  { name: "Biceps Short Head", desc: "Inner biceps (short head)", exercise: "Preacher Curls or Concentration Curls", x: 16, y: 30, w: 10, h: 8 },
  { name: "Biceps Short Head", desc: "Inner biceps (short head)", exercise: "Preacher Curls or Concentration Curls", x: 74, y: 30, w: 10, h: 8 },
  { name: "Brachialis", desc: "Under the biceps", exercise: "Hammer Curls", x: 12, y: 28, w: 8, h: 7 },
  { name: "Brachialis", desc: "Under the biceps", exercise: "Hammer Curls", x: 80, y: 28, w: 8, h: 7 },
  { name: "Forearm Flexors", desc: "Wrist & finger flexors", exercise: "Wrist Curls", x: 8, y: 38, w: 10, h: 9 },
  { name: "Forearm Flexors", desc: "Wrist & finger flexors", exercise: "Wrist Curls", x: 82, y: 38, w: 10, h: 9 },
  { name: "Upper Abs", desc: "Upper rectus abdominis", exercise: "Crunches or Cable Crunches", x: 38, y: 33, w: 24, h: 7 },
  { name: "Lower Abs", desc: "Lower rectus abdominis", exercise: "Hanging Leg Raises", x: 38, y: 40, w: 24, h: 7 },
  { name: "External Obliques", desc: "Side abdominals", exercise: "Cable Woodchops or Russian Twists", x: 22, y: 34, w: 13, h: 12 },
  { name: "External Obliques", desc: "Side abdominals", exercise: "Cable Woodchops or Russian Twists", x: 65, y: 34, w: 13, h: 12 },
  { name: "Serratus Anterior", desc: "Finger-like muscles on ribs", exercise: "Scapular Push-ups or Pullovers", x: 24, y: 28, w: 8, h: 7 },
  { name: "Serratus Anterior", desc: "Finger-like muscles on ribs", exercise: "Scapular Push-ups or Pullovers", x: 68, y: 28, w: 8, h: 7 },
  { name: "Hip Flexors", desc: "Iliopsoas & rectus femoris origin", exercise: "Hanging Knee Raises or Cable Pull-ins", x: 34, y: 47, w: 32, h: 6 },
  { name: "Rectus Femoris", desc: "Central quadriceps", exercise: "Squats or Leg Extensions", x: 40, y: 54, w: 20, h: 12 },
  { name: "Vastus Lateralis", desc: "Outer quad sweep", exercise: "Leg Press (feet low) or Squats", x: 28, y: 55, w: 12, h: 14 },
  { name: "Vastus Medialis", desc: "Teardrop (VMO)", exercise: "Heel-elevated Squats or Leg Extensions", x: 52, y: 58, w: 12, h: 12 },
  { name: "Adductors", desc: "Inner thigh", exercise: "Copenhagen Plank or Adductor Machine", x: 38, y: 60, w: 24, h: 10 },
  { name: "Abductors", desc: "Glute medius / outer hip", exercise: "Side-lying Leg Raises or Band Walks", x: 18, y: 50, w: 12, h: 10 },
  { name: "Abductors", desc: "Glute medius / outer hip", exercise: "Side-lying Leg Raises or Band Walks", x: 70, y: 50, w: 12, h: 10 },
  { name: "Palmar Fascia", desc: "Palm connective tissue", exercise: "Grip training / Rice bucket", x: 4, y: 48, w: 9, h: 7 },
  { name: "Palmar Fascia", desc: "Palm connective tissue", exercise: "Grip training / Rice bucket", x: 87, y: 48, w: 9, h: 7 },
  { name: "Neck", desc: "Sternocleidomastoid & deep neck flexors", exercise: "Neck Flexion / Harness work", x: 40, y: 6, w: 20, h: 7 }
];

const backMuscles = [
  { name: "Upper Traps", desc: "Upper trapezius", exercise: "Shrugs or Farmer’s Walks", x: 32, y: 7, w: 36, h: 7 },
  { name: "Mid Traps", desc: "Middle trapezius / rhomboids area", exercise: "Face Pulls or Chest-supported Rows", x: 30, y: 14, w: 40, h: 7 },
  { name: "Lower Traps", desc: "Lower trapezius", exercise: "Prone Y-Raises or Overhead Shrugs", x: 34, y: 20, w: 32, h: 6 },
  { name: "Rhomboids", desc: "Between the shoulder blades", exercise: "Seated Cable Rows (close grip)", x: 36, y: 18, w: 28, h: 6 },
  { name: "Rear Delts", desc: "Posterior deltoid", exercise: "Reverse Flyes or Face Pulls", x: 16, y: 14, w: 13, h: 8 },
  { name: "Rear Delts", desc: "Posterior deltoid", exercise: "Reverse Flyes or Face Pulls", x: 71, y: 14, w: 13, h: 8 },
  { name: "Lats (Upper)", desc: "Upper latissimus dorsi", exercise: "Pull-ups or Lat Pulldowns", x: 20, y: 22, w: 60, h: 8 },
  { name: "Lats (Lower)", desc: "Lower latissimus dorsi", exercise: "Straight-arm Pulldowns or Rows", x: 22, y: 30, w: 56, h: 8 },
  { name: "Erector Spinae", desc: "Lower back / spinal erectors", exercise: "Romanian Deadlifts or Back Extensions", x: 36, y: 36, w: 28, h: 9 },
  { name: "Triceps Long Head", desc: "Long head of triceps", exercise: "Overhead Triceps Extensions", x: 10, y: 22, w: 11, h: 11 },
  { name: "Triceps Long Head", desc: "Long head of triceps", exercise: "Overhead Triceps Extensions", x: 79, y: 22, w: 11, h: 11 },
  { name: "Triceps Lateral Head", desc: "Outer triceps (horseshoe)", exercise: "Triceps Pushdowns or Dips", x: 12, y: 28, w: 10, h: 9 },
  { name: "Triceps Lateral Head", desc: "Outer triceps (horseshoe)", exercise: "Triceps Pushdowns or Dips", x: 78, y: 28, w: 10, h: 9 },
  { name: "Glute Max", desc: "Gluteus maximus", exercise: "Hip Thrusts or Bulgarian Split Squats", x: 28, y: 45, w: 44, h: 10 },
  { name: "Glute Med", desc: "Gluteus medius", exercise: "Side-lying Clams or Banded Abductions", x: 20, y: 46, w: 12, h: 8 },
  { name: "Glute Med", desc: "Gluteus medius", exercise: "Side-lying Clams or Banded Abductions", x: 68, y: 46, w: 12, h: 8 },
  { name: "Hamstrings", desc: "Biceps femoris, semitendinosus, semimembranosus", exercise: "Romanian Deadlifts or Nordic Curls", x: 28, y: 56, w: 18, h: 14 },
  { name: "Hamstrings", desc: "Biceps femoris, semitendinosus, semimembranosus", exercise: "Romanian Deadlifts or Nordic Curls", x: 54, y: 56, w: 18, h: 14 },
  { name: "IT Band", desc: "Iliotibial band", exercise: "Foam rolling + Hip Abduction work", x: 18, y: 54, w: 10, h: 16 },
  { name: "IT Band", desc: "Iliotibial band", exercise: "Foam rolling + Hip Abduction work", x: 72, y: 54, w: 10, h: 16 },
  { name: "Calves (Gastroc)", desc: "Gastrocnemius", exercise: "Standing Calf Raises", x: 32, y: 74, w: 14, h: 9 },
  { name: "Calves (Gastroc)", desc: "Gastrocnemius", exercise: "Standing Calf Raises", x: 54, y: 74, w: 14, h: 9 },
  { name: "Soleus", desc: "Deeper calf muscle", exercise: "Seated Calf Raises", x: 34, y: 82, w: 12, h: 6 },
  { name: "Soleus", desc: "Deeper calf muscle", exercise: "Seated Calf Raises", x: 54, y: 82, w: 12, h: 6 },
  { name: "Plantar Fascia", desc: "Sole of the foot", exercise: "Toe Yoga / Barefoot walking", x: 30, y: 90, w: 16, h: 6 },
  { name: "Plantar Fascia", desc: "Sole of the foot", exercise: "Toe Yoga / Barefoot walking", x: 54, y: 90, w: 16, h: 6 }
];

let rotationY = 0;
let isDragging = false;
let lastX = 0;
let currentSide = 'front'; // which face is primarily visible

const scene = () => document.querySelector('.scene');
const panel = () => document.getElementById('panel');
const overlay = () => document.getElementById('overlay');

function updateTransform() {
  // Normalize rotation
  let r = ((rotationY % 360) + 360) % 360;
  scene().style.transform = `rotateY(${rotationY}deg)`;

  // Determine visible side (roughly)
  const normalized = r > 180 ? r - 360 : r;
  currentSide = Math.abs(normalized) < 90 ? 'front' : 'back';

  // Enable/disable hotspot pointer events based on side
  document.querySelectorAll('.face.front .hotspot').forEach(h => {
    h.style.pointerEvents = currentSide === 'front' ? 'auto' : 'none';
  });
  document.querySelectorAll('.face.back .hotspot').forEach(h => {
    h.style.pointerEvents = currentSide === 'back' ? 'auto' : 'none';
  });
}

function createHotspots(faceEl, muscles) {
  faceEl.querySelectorAll('.hotspot').forEach(el => el.remove());
  muscles.forEach(m => {
    const el = document.createElement('div');
    el.className = 'hotspot';
    el.style.left = m.x + '%';
    el.style.top = m.y + '%';
    el.style.width = m.w + '%';
    el.style.height = m.h + '%';
    el.dataset.name = m.name;
    el.dataset.desc = m.desc || '';
    el.dataset.exercise = m.exercise || '';

    el.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); // prevent starting a drag
      el.classList.add('active');
    });
    el.addEventListener('pointerup', (e) => {
      e.stopPropagation();
      el.classList.remove('active');
      openPanel(m.name, m.desc, m.exercise);
    });
    el.addEventListener('pointerleave', () => el.classList.remove('active'));

    faceEl.appendChild(el);
  });
}

function openPanel(name, desc, exercise) {
  document.getElementById('panel-title').textContent = name;
  document.getElementById('panel-desc').textContent = desc;
  document.getElementById('panel-exercise').textContent = exercise;
  panel().classList.add('open');
  overlay().classList.add('show');
}

function closePanel() {
  panel().classList.remove('open');
  overlay().classList.remove('show');
}

function initDrag() {
  const stage = document.querySelector('.stage');

  const onStart = (x) => {
    isDragging = true;
    lastX = x;
  };

  const onMove = (x) => {
    if (!isDragging) return;
    const delta = x - lastX;
    rotationY += delta * 0.55;
    lastX = x;
    updateTransform();
  };

  const onEnd = () => {
    isDragging = false;
    // Optional snap to nearest 180°
    // const snapped = Math.round(rotationY / 180) * 180;
    // rotationY = snapped;
    // updateTransform();
  };

  // Mouse
  stage.addEventListener('mousedown', (e) => onStart(e.clientX));
  window.addEventListener('mousemove', (e) => onMove(e.clientX));
  window.addEventListener('mouseup', onEnd);

  // Touch
  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) onStart(e.touches[0].clientX);
  }, { passive: true });
  stage.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1) onMove(e.touches[0].clientX);
  }, { passive: true });
  stage.addEventListener('touchend', onEnd);
  stage.addEventListener('touchcancel', onEnd);
}

function init() {
  const frontFace = document.querySelector('.face.front');
  const backFace = document.querySelector('.face.back');

  createHotspots(frontFace, frontMuscles);
  createHotspots(backFace, backMuscles);

  initDrag();
  updateTransform();

  // Panel close
  document.getElementById('panel-close').addEventListener('click', closePanel);
  overlay().addEventListener('click', closePanel);

  // Service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(console.error);
  }
}

document.addEventListener('DOMContentLoaded', init);
