const defaultStations = [
  {
    code: 'CSMT',
    city: 'Mumbai',
    name: 'Chhatrapati Shivaji Maharaj Terminus',
  },
  { code: 'NDLS', city: 'New Delhi', name: 'New Delhi Junction' },
  { code: 'BCT', city: 'Mumbai', name: 'Mumbai Central' },
  { code: 'MMCT', city: 'Mumbai', name: 'Mumbai Central (MMCT)' },
  { code: 'SBC', city: 'Bengaluru', name: 'Krantivira Sangolli Rayanna' },
  { code: 'YPR', city: 'Bengaluru', name: 'Yesvantpur Junction' },
  { code: 'MAS', city: 'Chennai', name: 'Chennai Central' },
  { code: 'HWH', city: 'Kolkata', name: 'Howrah Junction' },
  { code: 'PNBE', city: 'Patna', name: 'Patna Junction' },
  { code: 'BBS', city: 'Bhubaneswar', name: 'Bhubaneswar' },
  { code: 'ADI', city: 'Ahmedabad', name: 'Ahmedabad Junction' },
  { code: 'LKO', city: 'Lucknow', name: 'Lucknow NR' },
  { code: 'BPL', city: 'Bhopal', name: 'Bhopal Junction' },
  { code: 'KOTA', city: 'Kota', name: 'Kota Junction' },
  { code: 'NZM', city: 'New Delhi', name: 'Hazrat Nizamuddin' },
];

let stations = [...defaultStations];

const getStationByCode = (code) =>
  stations.find((station) => station.code === code);

const padTime = (value) => String(value).padStart(2, '0');

const buildTime = (hourSeed = 6, minutes = 0) =>
  `${padTime(hourSeed % 24)}:${padTime(minutes)}`;

const generateTrainNumber = (originCode, destinationCode, index) => {
  const base =
    originCode.charCodeAt(0) * 2 +
    destinationCode.charCodeAt(destinationCode.length - 1) * 3;
  return String(15000 + base + index * 7);
};

const generateDynamicTrains = (originCode, destinationCode) => {
  const originStation = getStationByCode(originCode) || { code: originCode, city: originCode };
  const destinationStation =
    getStationByCode(destinationCode) || { code: destinationCode, city: destinationCode };
  const templateNames = [
    `${originStation.city} ${destinationStation.city} Superfast`,
    `${originStation.city} - ${destinationStation.city} Express`,
    `${destinationStation.city} Sampark Kranti`,
  ];
  return templateNames.map((name, index) => {
    const departureHour =
      (6 + index * 6 + originCode.charCodeAt(index % originCode.length)) % 24;
    const durationHours =
      10 +
      ((originCode.charCodeAt(0) + destinationCode.charCodeAt(0) + index * 5) % 11);
    const arrivalHour = (departureHour + durationHours) % 24;
    const durationMinutes = (index * 15) % 60;
    return {
      number: generateTrainNumber(originCode, destinationCode, index),
      name,
      origin: originCode,
      destination: destinationCode,
      departure: buildTime(departureHour, index % 2 ? 40 : 5),
      arrival: buildTime(arrivalHour, (index * 20) % 60),
      duration: `${durationHours}h ${durationMinutes}m`,
      days: ['Daily', 'Mon, Wed, Fri', 'Tue, Thu, Sat'][index % 3],
      classes: index === 0 ? ['1A', '2A', '3A'] : ['2A', '3A', 'SL'],
      status: index === 0 ? 'Available 24' : index === 1 ? 'RAC 10' : 'WL 08',
    };
  });
};

const defaultTrainSchedules = [
  {
    number: '12951',
    name: 'Mumbai Rajdhani Express',
    origin: 'CSMT',
    destination: 'NDLS',
    departure: '16:35',
    arrival: '08:35',
    duration: '16h 00m',
    days: 'Daily',
    classes: ['1A', '2A', '3A'],
    status: 'Available 18',
  },
  {
    number: '12953',
    name: 'August Kranti Rajdhani',
    origin: 'CSMT',
    destination: 'NDLS',
    departure: '17:10',
    arrival: '10:05',
    duration: '16h 55m',
    days: 'Mon, Wed, Fri, Sun',
    classes: ['1A', '2A', '3A'],
    status: 'WL 05',
  },
  {
    number: '12321',
    name: 'Howrah Mumbai Mail',
    origin: 'HWH',
    destination: 'CSMT',
    departure: '20:15',
    arrival: '05:00',
    duration: '32h 45m',
    days: 'Daily',
    classes: ['1A', '2A', '3A', 'SL'],
    status: 'Available 42',
  },
  {
    number: '12815',
    name: 'Nandan Kanan Express',
    origin: 'BBS',
    destination: 'NDLS',
    departure: '10:55',
    arrival: '15:05',
    duration: '28h 10m',
    days: 'Daily',
    classes: ['2A', '3A', 'SL'],
    status: 'Available 22',
  },
  {
    number: '12627',
    name: 'Karnataka Express',
    origin: 'SBC',
    destination: 'NDLS',
    departure: '19:20',
    arrival: '09:00',
    duration: '37h 40m',
    days: 'Daily',
    classes: ['1A', '2A', '3A', 'SL'],
    status: 'GNWL 12',
  },
  {
    number: '12958',
    name: 'Ahmedabad Garib Rath',
    origin: 'ADI',
    destination: 'NDLS',
    departure: '20:40',
    arrival: '10:35',
    duration: '13h 55m',
    days: 'Tue, Thu, Sat',
    classes: ['3A'],
    status: 'Available 60',
  },
  {
    number: '12561',
    name: 'Swaraj Express',
    origin: 'BCT',
    destination: 'NDLS',
    departure: '11:00',
    arrival: '06:10',
    duration: '19h 10m',
    days: 'Tue, Thu, Sun',
    classes: ['1A', '2A', '3A'],
    status: 'Available 08',
  },
  {
    number: '12925',
    name: 'Paschim Express',
    origin: 'NDLS',
    destination: 'BCT',
    departure: '16:45',
    arrival: '20:45',
    duration: '28h 00m',
    days: 'Daily',
    classes: ['1A', '2A', '3A', 'SL'],
    status: 'GNWL 24',
  },
  {
    number: '12216',
    name: 'Delhi Garib Rath',
    origin: 'NDLS',
    destination: 'BCT',
    departure: '15:35',
    arrival: '09:45',
    duration: '18h 10m',
    days: 'Mon, Wed, Fri',
    classes: ['3A'],
    status: 'WL 08',
  },
  {
    number: '12432',
    name: 'Trivandrum Rajdhani',
    origin: 'NZM',
    destination: 'BCT',
    departure: '06:00',
    arrival: '08:35',
    duration: '26h 35m',
    days: 'Tue, Thu, Sat',
    classes: ['1A', '2A', '3A'],
    status: 'Available 12',
  },
  {
    number: '12392',
    name: 'Shramjeevi Superfast',
    origin: 'NDLS',
    destination: 'PNBE',
    departure: '13:10',
    arrival: '04:45',
    duration: '15h 35m',
    days: 'Daily',
    classes: ['2A', '3A', 'SL'],
    status: 'RAC 18',
  },
  {
    number: '12931',
    name: 'Ahmedabad Double Decker',
    origin: 'BCT',
    destination: 'ADI',
    departure: '06:00',
    arrival: '12:20',
    duration: '6h 20m',
    days: 'Daily',
    classes: ['CC', 'EC'],
    status: 'Available 32',
  },
  {
    number: '22964',
    name: 'Sabarmati Express',
    origin: 'ADI',
    destination: 'BCT',
    departure: '18:10',
    arrival: '23:55',
    duration: '5h 45m',
    days: 'Daily',
    classes: ['CC', '2S'],
    status: 'Available 40',
  },
  {
    number: '22159',
    name: 'Mumbai Chennai Superfast',
    origin: 'BCT',
    destination: 'MAS',
    departure: '13:30',
    arrival: '16:10',
    duration: '26h 40m',
    days: 'Tue, Thu, Sat',
    classes: ['1A', '2A', '3A', 'SL'],
    status: 'WL 12',
  },
  {
    number: '22160',
    name: 'Chennai Mumbai Superfast',
    origin: 'MAS',
    destination: 'BCT',
    departure: '07:15',
    arrival: '09:50',
    duration: '26h 35m',
    days: 'Mon, Wed, Fri',
    classes: ['1A', '2A', '3A', 'SL'],
    status: 'Available 18',
  },
  {
    number: '22691',
    name: 'Rajdhani Special',
    origin: 'SBC',
    destination: 'NDLS',
    departure: '20:20',
    arrival: '05:55',
    duration: '33h 35m',
    days: 'Daily',
    classes: ['1A', '2A', '3A'],
    status: 'Available 14',
  },
  {
    number: '16588',
    name: 'Bangalore Express',
    origin: 'BCT',
    destination: 'SBC',
    departure: '22:00',
    arrival: '07:15',
    duration: '33h 15m',
    days: 'Daily',
    classes: ['2A', '3A', 'SL'],
    status: 'RAC 22',
  },
  {
    number: '16587',
    name: 'Bangalore Express',
    origin: 'SBC',
    destination: 'BCT',
    departure: '22:30',
    arrival: '07:50',
    duration: '33h 20m',
    days: 'Daily',
    classes: ['2A', '3A', 'SL'],
    status: 'Available 26',
  },
];

let trainSchedules = [...defaultTrainSchedules];

const normalizeTrainRow = (train) => ({
  ...train,
  days:
    typeof train.days === 'string'
      ? train.days.replace(/\|/g, ', ')
      : train.days || 'Daily',
  classes: Array.isArray(train.classes)
    ? train.classes
    : typeof train.classes === 'string'
    ? train.classes.split('|').map((entry) => entry.trim())
    : ['2A', '3A', 'SL'],
});

const fetchJson = async (url) => {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  return response.json();
};

const loadSyncedData = async () => {
  try {
    const [remoteStations, remoteTrains] = await Promise.all([
      fetchJson('data/generated/stations.json'),
      fetchJson('data/generated/trains.json'),
    ]);
    if (Array.isArray(remoteStations) && remoteStations.length) {
      stations = remoteStations;
    }
    if (Array.isArray(remoteTrains) && remoteTrains.length) {
      trainSchedules = remoteTrains.map(normalizeTrainRow);
    }
  } catch (error) {
    console.warn('Falling back to embedded timetable data.', error);
  }
};

const getTrainsForRoute = (originCode, destinationCode) => {
  const direct = trainSchedules.filter(
    (train) => train.origin === originCode && train.destination === destinationCode
  );
  return direct.length ? direct : generateDynamicTrains(originCode, destinationCode);
};

const pickInterchangeStations = (originCode, destinationCode, count = 2) => {
  const pool = stations.filter(
    (station) => station.code !== originCode && station.code !== destinationCode
  );
  if (!pool.length) return [];
  const startIndex =
    (originCode.charCodeAt(0) + destinationCode.charCodeAt(0)) % pool.length;
  const picks = [];
  for (let i = 0; i < pool.length && picks.length < count; i += 1) {
    picks.push(pool[(startIndex + i) % pool.length]);
  }
  return picks;
};

const buildAlternateJourneys = (originCode, destinationCode) => {
  const interchangeStations = pickInterchangeStations(originCode, destinationCode, 2);
  if (!interchangeStations.length) return null;

  const origin = getStationByCode(originCode);
  const destination = getStationByCode(destinationCode);

  const trainTrain = interchangeStations.map((midStation, index) => ({
    title: `Break at ${midStation.city}`,
    totalDuration: `${20 + index * 2}h ${30 + index * 10}m`,
    status: index === 0 ? 'Seats open' : 'Tatkal ready',
    legs: [
      {
        mode: 'train',
        number: generateTrainNumber(originCode, midStation.code, index),
        name: `${origin?.city || originCode} - ${midStation.city} Express`,
        origin: originCode,
        destination: midStation.code,
        departure: buildTime(6 + index * 4, 20),
        arrival: buildTime(12 + index * 5, 10),
      },
      {
        mode: 'train',
        number: generateTrainNumber(midStation.code, destinationCode, index + 1),
        name: `${midStation.city} - ${destination?.city || destinationCode} SF`,
        origin: midStation.code,
        destination: destinationCode,
        departure: buildTime(13 + index * 4, 40),
        arrival: buildTime(22 + index * 3, 30),
      },
    ],
  }));

  const trainBus = interchangeStations.map((midStation, index) => ({
    title: `Complete by bus via ${midStation.city}`,
    totalDuration: `${22 + index * 3}h ${45 + index * 10}m`,
    status: 'Bus seats 12',
    legs: [
      {
        mode: 'train',
        number: generateTrainNumber(originCode, midStation.code, index + 2),
        name: `${origin?.city || originCode} Intercity`,
        origin: originCode,
        destination: midStation.code,
        departure: buildTime(5 + index * 3, 50),
        arrival: buildTime(13 + index * 3, 25),
      },
      {
        mode: 'bus',
        operator: `${midStation.city} Volvo`,
        origin: `${midStation.city} ISBT`,
        destination: `${destination?.city || destinationCode} Central`,
        departure: buildTime(15 + index * 2, 10),
        arrival: buildTime(26 + index * 3, 35),
      },
    ],
  }));

  return {
    trainTrain,
    trainBus,
  };
};

const findStation = (query = '') => {
  if (!query) return null;
  const normalized = query.trim().toLowerCase();
  return (
    stations.find((station) => station.code.toLowerCase() === normalized) ||
    stations.find((station) => station.city.toLowerCase() === normalized) ||
    stations.find((station) => station.name.toLowerCase().includes(normalized)) ||
    stations.find((station) => station.code.toLowerCase().includes(normalized))
  );
};

const formatStationDisplay = (station) =>
  station ? `${station.code} - ${station.city}` : '';

const attachStationAutocomplete = () => {
  const stationInputs = document.querySelectorAll('[data-station-input]');
  if (!stationInputs.length) return;

  stationInputs.forEach((input) => {
    const suggestionBox = document.createElement('div');
    suggestionBox.className = 'station-suggestions';
    suggestionBox.setAttribute('role', 'listbox');
    suggestionBox.hidden = true;
    input.insertAdjacentElement('afterend', suggestionBox);

    const hideSuggestions = () => {
      suggestionBox.hidden = true;
    };

    const handleSelection = (station) => {
      input.value = `${station.city} (${station.code})`;
      input.dataset.stationCode = station.code;
      input.dataset.stationCity = station.city;
      input.dataset.stationName = station.name;
      hideSuggestions();
      input.dispatchEvent(
        new CustomEvent('stationchange', { detail: station, bubbles: true })
      );
    };

    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      if (!query) {
        hideSuggestions();
        return;
      }

      const matches = stations
        .filter(
          (station) =>
            station.code.toLowerCase().includes(query) ||
            station.city.toLowerCase().includes(query) ||
            station.name.toLowerCase().includes(query)
        )
        .slice(0, 6);

      suggestionBox.innerHTML = '';

      if (!matches.length) {
        hideSuggestions();
        return;
      }

      matches.forEach((station) => {
        const optionButton = document.createElement('button');
        optionButton.type = 'button';
        optionButton.className = 'station-option';
        optionButton.setAttribute('role', 'option');
        optionButton.innerHTML = `
          <span class="station-option__title">${station.code} - ${station.city}</span>
          <span class="station-option__subtitle">${station.name}</span>
        `;
        optionButton.addEventListener('click', () => handleSelection(station));
        suggestionBox.appendChild(optionButton);
      });

      suggestionBox.hidden = false;
    });

    input.addEventListener('blur', () => {
      // delay hiding to allow button click
      setTimeout(hideSuggestions, 120);
    });
  });
};

const ensureStationData = (input) => {
  if (!input) return null;
  if (input.dataset.stationCode) {
    return stations.find((station) => station.code === input.dataset.stationCode);
  }
  const fallback = findStation(input.value);
  if (fallback) {
    input.dataset.stationCode = fallback.code;
    input.dataset.stationCity = fallback.city;
    input.dataset.stationName = fallback.name;
    input.value = `${fallback.city} (${fallback.code})`;
  }
  return fallback;
};

const swapStationInputs = (inputA, inputB) => {
  if (!inputA || !inputB) return;
  const valueA = inputA.value;
  const datasetA = { ...inputA.dataset };
  const datasetB = { ...inputB.dataset };

  inputA.value = inputB.value;
  inputB.value = valueA;

  Object.keys(inputA.dataset).forEach((key) => delete inputA.dataset[key]);
  Object.keys(inputB.dataset).forEach((key) => delete inputB.dataset[key]);

  Object.entries(datasetB).forEach(([key, val]) => {
    if (val) inputA.dataset[key] = val;
  });
  Object.entries(datasetA).forEach(([key, val]) => {
    if (val) inputB.dataset[key] = val;
  });
};

const initTravelModeToggle = () => {
  const toggleButtons = document.querySelectorAll('.toggle-btn[data-mode]');
  const modeInput = document.querySelector('[data-travel-mode]');
  if (!toggleButtons.length || !modeInput) return;

  toggleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      toggleButtons.forEach((btn) => {
        btn.classList.toggle('active', btn === button);
        btn.setAttribute('aria-selected', btn === button ? 'true' : 'false');
      });
      modeInput.value = button.dataset.mode || 'only';
    });
  });
};

const initBookingFormNavigation = () => {
  const form = document.querySelector('[data-booking-form]');
  if (!form) return;

  const originInput = form.querySelector('[data-station-input="origin"]');
  const destinationInput = form.querySelector('[data-station-input="destination"]');
  const swapBtn = form.querySelector('.swap-btn');

  if (swapBtn && originInput && destinationInput) {
    swapBtn.addEventListener('click', () => swapStationInputs(originInput, destinationInput));
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const origin = ensureStationData(originInput);
    const destination = ensureStationData(destinationInput);

    if (!origin || !destination) {
      window.alert('Please choose valid origin and destination stations.');
      return;
    }

    if (origin.code === destination.code) {
      window.alert('Choose different stations for origin and destination.');
      return;
    }

    const params = new URLSearchParams({
      origin: origin.code,
      destination: destination.code,
      date: form.elements.date.value,
      travelClass: form.elements.travelClass.value || '3A - AC 3 Tier',
      travelMode: form.elements.travelMode?.value || 'only',
    });

    window.location.href = `results.html?${params.toString()}`;
  });
};

const renderResultCards = (listEl, trains = []) => {
  listEl.innerHTML = '';
  trains.forEach((train) => {
    const routeLabel = `${train.origin} → ${train.destination}`;
    const timeLabel = `${train.departure} – ${train.arrival}`;
    const card = document.createElement('article');
    card.className = 'train-card';
    card.innerHTML = `
      <div class="train-card__header">
        <div>
          <p class="train-number">${train.number}</p>
          <h3>${train.name}</h3>
        </div>
        <span class="badge">${train.status}</span>
      </div>
      <div class="train-card__body">
        <div>
          <p class="time">${train.departure}</p>
          <p class="station">${train.origin}</p>
        </div>
        <div class="duration">
          <span>${train.duration}</span>
          <div class="duration-line"></div>
        </div>
        <div>
          <p class="time">${train.arrival}</p>
          <p class="station">${train.destination}</p>
        </div>
      </div>
      <div class="train-card__footer">
        <p>${train.days}</p>
        <p>Classes: ${train.classes.join(', ')}</p>
        <button
          class="primary-btn"
          data-book-btn
          data-train-name="${train.name}"
          data-train-number="${train.number}"
          data-route="${routeLabel}"
          data-time="${timeLabel}"
        >
          Book now
        </button>
      </div>
    `;
    listEl.appendChild(card);
  });
};

const renderAlternateCards = (listEl, journeys = [], mode = 'train-train') => {
  listEl.innerHTML = '';
  journeys.forEach((journey) => {
    const firstLeg = journey.legs[0];
    const lastLeg = journey.legs[journey.legs.length - 1];
    const routeLabel = `${firstLeg.origin} → ${lastLeg.destination}`;
    const timeLabel = `${firstLeg.departure} – ${lastLeg.arrival}`;
    const card = document.createElement('article');
    card.className = 'multi-card';
    const legsMarkup = journey.legs
      .map(
        (leg) => `
        <div class="leg">
          <div>
            <p class="leg-mode">${leg.mode === 'bus' ? 'Bus' : 'Train'}</p>
            <p>${leg.number || leg.operator} · ${leg.name || leg.operator || ''}</p>
            <p>${leg.origin} → ${leg.destination}</p>
          </div>
          <div class="leg-times">
            <p>${leg.departure}</p>
            <p>${leg.arrival}</p>
          </div>
        </div>
      `
      )
      .join('');

    card.innerHTML = `
      <div>
        <h3>${journey.title}</h3>
        <div class="leg-list">${legsMarkup}</div>
      </div>
      <div class="multi-card__footer">
        <span>Total duration: ${journey.totalDuration}</span>
        <span>${journey.status}</span>
        <button
          class="primary-btn"
          data-book-btn
          data-journey-title="${journey.title}"
          data-route="${routeLabel}"
          data-time="${timeLabel}"
          data-journey-mode="${mode}"
        >
          Hold seats
        </button>
      </div>
    `;
    listEl.appendChild(card);
  });
};

const initResultsPage = () => {
  const listEl = document.querySelector('[data-results-list]');
  if (!listEl) return;

  const params = new URLSearchParams(window.location.search);
  const originCode = (params.get('origin') || '').toUpperCase();
  const destinationCode = (params.get('destination') || '').toUpperCase();
  const date = params.get('date') || new Date().toISOString().slice(0, 10);
  const travelClass = params.get('travelClass') || '3A - AC 3 Tier';
  const travelMode = (params.get('travelMode') || 'only').toLowerCase();

  const originStation = stations.find((station) => station.code === originCode);
  const destinationStation = stations.find(
    (station) => station.code === destinationCode
  );

  const routeLabel = document.querySelector('[data-route-label]');
  const routeTitle = document.querySelector('[data-route-title]');
  const routeDate = document.querySelector('[data-route-date]');
  const routeClass = document.querySelector('[data-route-class]');
  const emptyState = document.querySelector('[data-empty-state]');

  if (routeLabel && originStation && destinationStation) {
    routeLabel.textContent = `${originStation.city} ➜ ${destinationStation.city}`;
  }

  if (routeTitle && originStation && destinationStation) {
    routeTitle.textContent = `${originStation.code} to ${destinationStation.code}`;
  }

  if (routeDate) {
    const formatted = new Date(date).toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    routeDate.textContent = `Travel date: ${formatted}`;
  }

  if (routeClass) {
    routeClass.textContent = travelClass;
  }

  const matchingTrains = getTrainsForRoute(originCode, destinationCode);

  renderResultCards(listEl, matchingTrains);

  if (emptyState) {
    emptyState.hidden = Boolean(matchingTrains.length);
  }

  const waitlistNote = document.querySelector('[data-waitlist-note]');
  const hasConfirmed = matchingTrains.some((train) =>
    /available/i.test(train.status)
  );

  if (waitlistNote) {
    waitlistNote.hidden = hasConfirmed || !matchingTrains.length;
  }

  const alternates = buildAlternateJourneys(originCode, destinationCode);

  const trainTrainSection = document.querySelector('[data-train-train]');
  const trainTrainList = document.querySelector('[data-train-train-list]');
  const trainBusSection = document.querySelector('[data-train-bus]');
  const trainBusList = document.querySelector('[data-train-bus-list]');

  const shouldShowTrainTrain =
    (travelMode === 'train-train' || (!hasConfirmed && matchingTrains.length)) &&
    alternates &&
    alternates.trainTrain?.length;
  const shouldShowTrainBus =
    (travelMode === 'train-bus' || (!hasConfirmed && matchingTrains.length)) &&
    alternates &&
    alternates.trainBus?.length;

  if (trainTrainSection) {
    trainTrainSection.hidden = !shouldShowTrainTrain;
    if (shouldShowTrainTrain) {
      renderAlternateCards(trainTrainList, alternates.trainTrain, 'train-train');
    }
  }

  if (trainBusSection) {
    trainBusSection.hidden = !shouldShowTrainBus;
    if (shouldShowTrainBus) {
      renderAlternateCards(trainBusList, alternates.trainBus, 'train-bus');
    }
  }
};

const initBookingModal = () => {
  const modal = document.querySelector('.booking-modal');
  if (!modal) return;

  const summaryTrain = modal.querySelector('[data-booking-train]');
  const summaryRoute = modal.querySelector('[data-booking-route]');
  const summaryTime = modal.querySelector('[data-booking-time]');
  const form = modal.querySelector('[data-booking-details]');
  const successState = modal.querySelector('[data-booking-success]');
  const closeButtons = modal.querySelectorAll('[data-close-booking]');

  const openModal = (details) => {
    modal.hidden = false;
    summaryTrain.textContent = details.title || 'Selected trip';
    summaryRoute.textContent = details.route || '';
    summaryTime.textContent = details.time || '';
    form.reset();
    form.hidden = false;
    successState.hidden = true;
  };

  const closeModal = () => {
    modal.hidden = true;
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-book-btn]');
    if (!trigger) return;
    const title = trigger.dataset.journeyTitle || trigger.dataset.trainName || 'Selected trip';
    const route = trigger.dataset.route;
    const time = trigger.dataset.time;
    openModal({ title, route, time });
  });

  closeButtons.forEach((button) =>
    button.addEventListener('click', () => {
      closeModal();
    })
  );

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.hidden = true;
    successState.hidden = false;
  });
};

document.addEventListener('DOMContentLoaded', async () => {
  await loadSyncedData();
  attachStationAutocomplete();
  initTravelModeToggle();
  initBookingFormNavigation();
  initResultsPage();
  initBookingModal();
});

