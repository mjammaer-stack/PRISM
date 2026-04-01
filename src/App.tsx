import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'sms_photonics_v3';
const STATUS_COLORS = {
  Received: 'bg-blue-100 text-blue-800',
  'Under Review': 'bg-yellow-100 text-yellow-800',
  Accepted: 'bg-green-100 text-green-800',
  Rejected: 'bg-red-100 text-red-800',
  Enrolled: 'bg-purple-100 text-purple-800',
};
const STATUSES = [
  'Received',
  'Under Review',
  'Accepted',
  'Rejected',
  'Enrolled',
];
const COURSE_STATUSES = ['Planned', 'In Progress', 'Passed', 'Failed'];
const COURSE_STATUS_COLORS = {
  Planned: 'bg-gray-100 text-gray-600',
  'In Progress': 'bg-blue-100 text-blue-700',
  Passed: 'bg-green-100 text-green-700',
  Failed: 'bg-red-100 text-red-700',
};
const ACADEMIC_YEARS = [
  '2022-2023',
  '2023-2024',
  '2024-2025',
  '2025-2026',
  '2026-2027',
  '2027-2028',
];
const PHORTIFY_COUNTRIES = new Set([
  'Albania',
  'Algeria',
  'Argentina',
  'Armenia',
  'Australia',
  'Austria',
  'Azerbaijan',
  'Belgium',
  'Bosnia and Herzegovina',
  'Brazil',
  'Bulgaria',
  'Canada',
  'Croatia',
  'Cyprus',
  'Czechia',
  'Denmark',
  'Egypt',
  'Estonia',
  'Finland',
  'France',
  'Georgia',
  'Germany',
  'Greece',
  'Hungary',
  'Iceland',
  'India',
  'Ireland',
  'Israel',
  'Italy',
  'Japan',
  'Jordan',
  'Korea (South Korea)',
  'Kosovo',
  'Latvia',
  'Lebanon',
  'Libya',
  'Liechtenstein',
  'Lithuania',
  'Luxembourg',
  'Malta',
  'Mexico',
  'Moldova (Republic of)',
  'Montenegro',
  'Morocco',
  'Netherlands',
  'North Macedonia',
  'Norway',
  'Palestine',
  'Poland',
  'Portugal',
  'Romania',
  'Serbia',
  'Singapore',
  'Slovakia',
  'Slovenia',
  'Spain',
  'Sweden',
  'Switzerland',
  'Syria',
  'Taiwan',
  'Tunisia',
  'Turkey',
  'Ukraine',
  'United States (US)',
]);
const ALL_COUNTRIES = [
  ...new Set([
    ...PHORTIFY_COUNTRIES,
    'Afghanistan',
    'Angola',
    'Bahrain',
    'Bangladesh',
    'Belarus',
    'Bolivia',
    'Botswana',
    'Cambodia',
    'Cameroon',
    'Chile',
    'China',
    'Colombia',
    'Cuba',
    'DR Congo',
    'Ecuador',
    'El Salvador',
    'Ethiopia',
    'Gabon',
    'Ghana',
    'Guatemala',
    'Haiti',
    'Honduras',
    'Indonesia',
    'Iran',
    'Iraq',
    'Ivory Coast',
    'Jamaica',
    'Kazakhstan',
    'Kenya',
    'Kuwait',
    'Kyrgyzstan',
    'Laos',
    'Liberia',
    'Madagascar',
    'Malawi',
    'Malaysia',
    'Maldives',
    'Mali',
    'Mauritania',
    'Mozambique',
    'Myanmar',
    'Namibia',
    'Nepal',
    'Nicaragua',
    'Niger',
    'Nigeria',
    'North Korea',
    'Oman',
    'Pakistan',
    'Panama',
    'Paraguay',
    'Peru',
    'Philippines',
    'Qatar',
    'Russia',
    'Rwanda',
    'Saudi Arabia',
    'Senegal',
    'Somalia',
    'South Africa',
    'South Sudan',
    'Sri Lanka',
    'Sudan',
    'Tajikistan',
    'Tanzania',
    'Thailand',
    'Togo',
    'Trinidad and Tobago',
    'Turkmenistan',
    'Uganda',
    'United Arab Emirates',
    'Uruguay',
    'Uzbekistan',
    'Venezuela',
    'Vietnam',
    'Yemen',
    'Zambia',
    'Zimbabwe',
    'Other',
  ]),
].sort((a, b) => a.localeCompare(b));
const phortifyEligible = (nat, cgpa) =>
  PHORTIFY_COUNTRIES.has(nat) && parseFloat(cgpa) >= 3.2;

function maYearLabel(enrolmentYear, maYear) {
  const y =
    parseInt((enrolmentYear || '2025-2026').split('-')[0]) + (maYear - 1);
  return `${y}-${y + 1}`;
}

const PROG = {
  compulsoryY1: [
    { name: 'Business Management and Entrepreneurship', ects: 3 },
    { name: 'Lasers', ects: 4 },
    { name: 'Optical Materials', ects: 6 },
    { name: 'Photonics', ects: 4 },
    { name: 'Mathematics in Photonics', ects: 4 },
    { name: 'Laboratories in Photonics Research', ects: 6 },
    {
      name: 'Business Aspects of Technology: Micro-electronics and Photonics',
      ects: 3,
    },
    { name: 'Optical Communication Systems', ects: 6 },
    { name: 'Sensors, Actuators and Electronic Microsystems', ects: 6 },
    { name: 'Physics of Semiconductor Technologies and Devices', ects: 4 },
    { name: 'Microphotonics', ects: 6 },
  ],
  compulsoryY2: [{ name: 'Recent Trends in Photonics', ects: 4 }],
  thesis: [{ name: 'Master Thesis Project', ects: 30 }],
  ape: [
    {
      name: 'Introduction to Quantum Physics for Electrical Engineering',
      ects: 4,
    },
    { name: 'Micro- and nanophotonic semiconductor devices', ects: 4 },
    { name: 'Optical Sensors', ects: 4 },
    { name: 'Photovoltaic Energy Conversion', ects: 4 },
    { name: 'Quantum optics', ects: 4 },
    { name: 'Photonic Integrated Circuits', ects: 4 },
    { name: 'Lighting Technology', ects: 4 },
    { name: 'Research in Photonics', ects: 6 },
    { name: 'Machine Learning in Photonics', ects: 4 },
    {
      name: 'Technological processes for photonics and electronics: Laboratory',
      ects: 4,
    },
    { name: 'Biophotonics', ects: 4 },
    { name: 'Display Technology', ects: 4 },
    { name: 'High Speed Photonic Components', ects: 4 },
    { name: 'Non-linear optics', ects: 4 },
    { name: 'Optical Spectroscopy of Materials', ects: 4 },
    {
      name: 'Design of Refractive and Diffractive Optical Imaging Systems',
      ects: 4,
    },
    {
      name: 'Optical Design of Non-Imaging Systems with Ray-tracing software',
      ects: 4,
    },
  ],
  mdeModules: [
    {
      module: 'Computer Engineering',
      courses: [
        { name: 'Computer Vision', ects: 4 },
        { name: 'Cryptography', ects: 3 },
        { name: 'Distributed Computing and Storage Architectures', ects: 4 },
        { name: 'Web Technologies', ects: 3 },
        { name: 'Machine Learning and Big Data Processing', ects: 5 },
      ],
    },
    {
      module: 'Electronics and Information Technology',
      courses: [
        { name: 'Image and Video Technology', ects: 3 },
        { name: 'Hands-on channel coding', ects: 6 },
        { name: 'Communication Channels', ects: 5 },
        { name: 'Measurement and Data Driven Modeling', ects: 4 },
        { name: 'Digital Signal Processing', ects: 4 },
      ],
    },
    {
      module: 'Physics and Materials',
      courses: [
        { name: 'Computational Physics', ects: 6 },
        { name: 'Quantum Field Theory', ects: 6 },
        { name: 'Physics and Chemistry of Nanostructures', ects: 6 },
        { name: 'Modeling complex systems', ects: 6 },
      ],
    },
    {
      module: 'Biomedical Technology and -Engineering',
      courses: [
        { name: 'Medical Imaging', ects: 6 },
        { name: 'Micro- and Nanobiotechnology', ects: 3 },
        {
          name: 'Biomedical Devices: Sensors, Stimulators and Drug Delivery Systems',
          ects: 4,
        },
        { name: 'Data Analytics in Health Care and Connected Care', ects: 6 },
        { name: 'Measurements and Analysis of Biomedical Signals', ects: 3 },
      ],
    },
    {
      module: 'Business Engineering',
      courses: [
        {
          name: 'Technological Business Development Project - EUTOPIA (3)',
          ects: 3,
        },
        {
          name: 'Technological Business Development Project - EUTOPIA (6)',
          ects: 6,
        },
        { name: 'Trade Mission', ects: 6 },
        { name: 'Advanced Data Science', ects: 6 },
        { name: 'Business Aspects of Technology: Biotechnology', ects: 3 },
      ],
    },
  ],
};

function getReqs(internship) {
  const long = internship === 'long' || internship === 'both';
  const short = internship === 'short' || internship === 'both';
  return {
    ape: internship === 'both' ? 8 : long || short ? 12 : 16,
    mde: long ? 12 : short ? 17 : 18,
  };
}

function buildCurriculum() {
  const c = [];
  PROG.compulsoryY1.forEach((x) =>
    c.push({
      name: x.name,
      ects: x.ects,
      type: 'compulsory',
      year: 1,
      status: 'Planned',
      grade: '',
    })
  );
  PROG.compulsoryY2.forEach((x) =>
    c.push({
      name: x.name,
      ects: x.ects,
      type: 'compulsory',
      year: 2,
      status: 'Planned',
      grade: '',
    })
  );
  PROG.thesis.forEach((x) =>
    c.push({
      name: x.name,
      ects: x.ects,
      type: 'thesis',
      year: 2,
      status: 'Planned',
      grade: '',
    })
  );
  return c;
}

function Badge({ children, color = 'gray' }) {
  const colors = {
    gray: 'bg-gray-100 text-gray-600',
    blue: 'bg-blue-100 text-blue-700',
    red: 'bg-red-100 text-red-700',
    green: 'bg-green-100 text-green-700',
    indigo: 'bg-indigo-100 text-indigo-700',
    purple: 'bg-purple-100 text-purple-700',
  };
  return (
    <span
      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
        colors[color] || colors.gray
      }`}
    >
      {children}
    </span>
  );
}

function makeStudent(app, idx) {
  return {
    ID: 'STU-' + Date.now() + '-' + (idx || 0),
    Name: app.Name || app.name || '',
    Email: app.Email || app.email || '',
    Programme: 'MSc Photonics Engineering',
    EnrolmentDate:
      app.ApplicationDate || app.date || new Date().toISOString().split('T')[0],
    Status: 'Active',
    Nationality: app.Nationality || app.nationality || '',
    Gender: app.Gender || app.gender || '',
    Degree: app.Degree || app.degree || '',
    CGPA: app.CGPA || app.cgpa || '',
    MasterMind: app.MasterMind || app.masterMind || 'No',
    Phortify: app.Phortify || 'No',
    StudentType: app.StudentType || app.studentType || '',
    enrolmentYear: app.EnrolmentYear || app.enrolmentYear || '2025-2026',
    internship: 'none',
    courses: buildCurriculum(),
    thesisTitle: '',
    thesisPromoter: '',
    thesisSupervisor: '',
    thesisAbstract: '',
    internshipType: '',
    internshipDestination: '',
    internshipHostType: '',
    internshipAgreement: '',
    internshipContact: '',
    internshipNotes: '',
  };
}

const EMPTY_APP = {
  name: '',
  email: '',
  date: new Date().toISOString().split('T')[0],
  status: 'Received',
  notes: '',
  nationality: '',
  cgpa: '',
  masterMind: 'No',
  degree: '',
  gender: '',
  enrolmentYear: '2025-2026',
  scholarshipAwarded: 'None',
  studentType: '',
};

export default function App() {
  const [view, setView] = useState('applicants');
  const [applicants, setApplicants] = useState([]);
  const [students, setStudents] = useState([]);
  const [newApp, setNewApp] = useState(EMPTY_APP);
  const [showForm, setShowForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCohort, setFilterCohort] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editApp, setEditApp] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [printStudent, setPrintStudent] = useState(null);
  const [studentSortDir, setStudentSortDir] = useState('asc');
  const [studentFilterType, setStudentFilterType] = useState('all');
  const [studentFilterDate, setStudentFilterDate] = useState('all');

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const apps = d.applicants || [];
      const stus = (d.students || []).map((s) => ({
        ...s,
        courses: (s.courses || []).map((c) =>
          c.type === 'mde' ? { ...c, year: 2 } : c
        ),
      }));
      setApplicants(apps);
      setStudents(stus);
    } catch (e) {}
  }, []);

  const persist = useCallback((apps, stus) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ applicants: apps, students: stus })
      );
    } catch (e) {}
  }, []);

  const addApplicant = () => {
    if (!newApp.name || !newApp.email) return;
    const phortify = phortifyEligible(newApp.nationality, newApp.cgpa)
      ? 'Yes'
      : 'No';
    const app = {
      ...newApp,
      ID: 'APP-' + Date.now(),
      Name: newApp.name,
      Email: newApp.email,
      ApplicationDate: newApp.date,
      Status: newApp.status,
      Nationality: newApp.nationality,
      CGPA: newApp.cgpa,
      MasterMind: newApp.masterMind,
      Degree: newApp.degree,
      Gender: newApp.gender,
      Notes: newApp.notes,
      EnrolmentYear: newApp.enrolmentYear,
      ScholarshipAwarded: newApp.scholarshipAwarded,
      StudentType: newApp.studentType,
      Programme: 'MSc Photonics Engineering',
      Phortify: phortify,
    };
    const u = [...applicants, app];
    setApplicants(u);
    persist(u, students);
    setNewApp(EMPTY_APP);
    setShowForm(false);
  };

  const saveEdit = () => {
    if (!editApp) return;
    const phortify = phortifyEligible(
      editApp.Nationality || editApp.nationality,
      editApp.CGPA || editApp.cgpa
    )
      ? 'Yes'
      : 'No';
    const updatedApp = { ...editApp, Phortify: phortify };
    const updatedApps = applicants.map((a) =>
      a.ID === editingId ? updatedApp : a
    );
    const email = (updatedApp.Email || updatedApp.email || '')
      .toLowerCase()
      .trim();
    const updatedStus = students.map((s) => {
      if ((s.Email || '').toLowerCase().trim() !== email) return s;
      return {
        ...s,
        Name: updatedApp.Name || updatedApp.name || s.Name,
        Email: updatedApp.Email || updatedApp.email || s.Email,
        Nationality:
          updatedApp.Nationality || updatedApp.nationality || s.Nationality,
        Gender: updatedApp.Gender || updatedApp.gender || s.Gender,
        Degree: updatedApp.Degree || updatedApp.degree || s.Degree,
        CGPA: updatedApp.CGPA || updatedApp.cgpa || s.CGPA,
        MasterMind:
          updatedApp.MasterMind || updatedApp.masterMind || s.MasterMind,
        Phortify: phortify,
        enrolmentYear:
          updatedApp.EnrolmentYear ||
          updatedApp.enrolmentYear ||
          s.enrolmentYear,
        StudentType:
          updatedApp.StudentType || updatedApp.studentType || s.StudentType,
      };
    });
    setApplicants(updatedApps);
    setStudents(updatedStus);
    persist(updatedApps, updatedStus);
    setEditingId(null);
    setEditApp(null);
  };

  const updateStatus = (app, newStatus) => {
    const updApps = applicants.map((a) =>
      a.ID === app.ID ? { ...a, Status: newStatus } : a
    );
    setApplicants(updApps);
    let updStus = students;
    const email = (app.Email || app.email || '').toLowerCase().trim();
    if (
      newStatus === 'Enrolled' &&
      !students.some((s) => (s.Email || '').toLowerCase().trim() === email)
    ) {
      updStus = [...students, makeStudent(app)];
      setStudents(updStus);
    }
    persist(updApps, updStus);
  };

  const deleteApplicant = (id) => {
    const app = applicants.find((a) => a.ID === id);
    if (!app) return;
    const email = (app.Email || app.email || '').toLowerCase().trim();
    const linked = students.some(
      (s) => (s.Email || '').toLowerCase().trim() === email
    );
    let removeStudent = false;
    if (linked) {
      removeStudent = window.confirm(
        `"${
          app.Name || app.name
        }" is also enrolled.\n\nOK = delete application AND student record\nCancel = delete application only`
      );
    }
    const updApps = applicants.filter((a) => a.ID !== id);
    const updStus = removeStudent
      ? students.filter((s) => (s.Email || '').toLowerCase().trim() !== email)
      : students;
    setApplicants(updApps);
    if (removeStudent) setStudents(updStus);
    persist(updApps, updStus);
  };

  const deleteStudent = (id) => {
    if (!window.confirm('Remove this student?')) return;
    const u = students.filter((s) => s.ID !== id);
    setStudents(u);
    persist(applicants, u);
  };

  const clearAllStudents = () => {
    if (!window.confirm('Clear ALL students? Cannot be undone.')) return;
    setStudents([]);
    persist(applicants, []);
  };

  const nuclearReset = () => {
    if (!window.confirm('Reset ALL data? Cannot be undone.')) return;
    localStorage.removeItem(STORAGE_KEY);
    setApplicants([]);
    setStudents([]);
  };

  const updateStudent = (stu) => {
    const u = students.map((s) => (s.ID === stu.ID ? stu : s));
    setStudents(u);
    persist(applicants, u);
  };

  const syncEnrolled = () => {
    const enrolled = applicants.filter(
      (a) => (a.Status || a.status) === 'Enrolled'
    );
    if (!enrolled.length) {
      alert('No enrolled applicants found.');
      return;
    }
    let updStus = [...students];
    let added = 0;
    enrolled.forEach((app, i) => {
      const email = (app.Email || app.email || '').toLowerCase().trim();
      if (
        !updStus.some((s) => (s.Email || '').toLowerCase().trim() === email)
      ) {
        updStus.push(makeStudent(app, i));
        added++;
      }
    });
    if (added > 0) {
      setStudents(updStus);
      persist(applicants, updStus);
      alert(`✅ ${added} student${added > 1 ? 's' : ''} synced!`);
    } else alert('All enrolled applicants are already in the Students list.');
  };

  const syncProfileData = () => {
    let updated = 0;
    const updatedStus = students.map((s) => {
      const email = (s.Email || '').toLowerCase().trim();
      const app = applicants.find(
        (a) => (a.Email || a.email || '').toLowerCase().trim() === email
      );
      if (!app) return s;
      updated++;
      const phortify = phortifyEligible(
        app.Nationality || app.nationality,
        app.CGPA || app.cgpa
      )
        ? 'Yes'
        : 'No';
      return {
        ...s,
        Name: app.Name || app.name || s.Name,
        Email: app.Email || app.email || s.Email,
        Nationality: app.Nationality || app.nationality || s.Nationality,
        Gender: app.Gender || app.gender || s.Gender,
        Degree: app.Degree || app.degree || s.Degree,
        CGPA: app.CGPA || app.cgpa || s.CGPA,
        MasterMind: app.MasterMind || app.masterMind || s.MasterMind,
        Phortify: phortify,
        enrolmentYear:
          app.EnrolmentYear || app.enrolmentYear || s.enrolmentYear,
        StudentType: app.StudentType || app.studentType || s.StudentType,
      };
    });
    setStudents(updatedStus);
    persist(applicants, updatedStus);
    alert(
      `✅ ${updated} student profile${
        updated !== 1 ? 's' : ''
      } synced from application data.`
    );
  };

  const filtered = applicants
    .filter(
      (a) => filterStatus === 'All' || (a.Status || a.status) === filterStatus
    )
    .filter(
      (a) =>
        filterCohort === 'all' ||
        (a.EnrolmentYear || a.enrolmentYear || '') === filterCohort
    )
    .filter(
      (a) =>
        !search ||
        (a.Name || a.name || '').toLowerCase().includes(search.toLowerCase()) ||
        (a.Email || a.email || '').toLowerCase().includes(search.toLowerCase())
    );

  const curStudent = selectedStudent
    ? students.find((s) => s.ID === selectedStudent)
    : null;

  return (
    <div className="min-h-screen bg-gray-50 text-sm">
      <div className="bg-indigo-700 text-white px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">🔷 PRISM</h1>
          <p className="text-indigo-200 text-xs">
            Photonics Registration & Information System Manager · Vrije
            Universiteit Brussel (MSPE)
          </p>
        </div>
        <div className="text-right text-xs text-indigo-300">
          <div>
            💾 Auto-saved · {applicants.length} applicants · {students.length}{' '}
            enrolled
          </div>
          <a
            href="https://www.vub.be/en/studying-vub/all-study-programmes-vub/bachelors-and-masters-programmes-vub/master-science-in-photonics-engineering/program/master/master-photonics-engineering-campus-track"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-300 hover:text-white text-xs mt-0.5 inline-block"
          >
            ↗ VUB Programme Page
          </a>
        </div>
      </div>

      <div className="bg-white border-b px-6 flex gap-1 pt-2">
        {[
          ['applicants', '📥 Applications'],
          ['students', '🎓 Students'],
          ['resits', '🔁 Resits'],
          ['mobility', '✈️ Mobility'],
        ].map(([k, l]) => (
          <button
            key={k}
            onClick={() => {
              setView(k);
              setSelectedStudent(null);
              setPrintStudent(null);
            }}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors ${
              view === k
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="p-6 max-w-5xl mx-auto">
        {/* APPLICATIONS */}
        {view === 'applicants' && (
          <div>
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <div className="flex gap-2 flex-wrap items-center">
                {['All', ...STATUSES].map((s) => (
                  <button
                    key={s}
                    onClick={() => setFilterStatus(s)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${
                      filterStatus === s
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
                    }`}
                  >
                    {s} (
                    {s === 'All'
                      ? applicants.length
                      : applicants.filter((a) => (a.Status || a.status) === s)
                          .length}
                    )
                  </button>
                ))}
                <select
                  className="border rounded-lg px-2 py-1.5 text-xs"
                  value={filterCohort}
                  onChange={(e) => setFilterCohort(e.target.value)}
                >
                  <option value="all">All cohorts</option>
                  {[
                    ...new Set(
                      applicants
                        .map((a) => a.EnrolmentYear || a.enrolmentYear)
                        .filter(Boolean)
                    ),
                  ]
                    .sort()
                    .map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                </select>
              </div>
              <button
                onClick={() => {
                  setShowForm(!showForm);
                  setEditingId(null);
                }}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
              >
                + New Application
              </button>
            </div>
            <input
              className="w-full border rounded-lg px-3 py-2 text-sm mb-4"
              placeholder="🔍 Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {showForm && (
              <AppForm
                app={newApp}
                setApp={setNewApp}
                onSave={addApplicant}
                onCancel={() => setShowForm(false)}
                title="New Application"
              />
            )}
            {editingId && editApp && (
              <AppForm
                app={editApp}
                setApp={setEditApp}
                onSave={saveEdit}
                onCancel={() => {
                  setEditingId(null);
                  setEditApp(null);
                }}
                title="Edit Application"
              />
            )}
            {filtered.length === 0 ? (
              <div className="bg-white rounded-xl border-2 border-dashed border-gray-200 p-10 text-center text-gray-400">
                <div className="text-3xl mb-2">📥</div>
                <p>No applications yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((app) => (
                  <div
                    key={app.ID}
                    className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-start justify-between gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-semibold text-gray-800">
                          {app.Name || app.name}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            STATUS_COLORS[app.Status || app.status] ||
                            'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {app.Status || app.status}
                        </span>
                        {(app.MasterMind || app.masterMind) === 'Yes' && (
                          <Badge color="indigo">🏅 Master Mind eligible</Badge>
                        )}
                        {app.Phortify === 'Yes' && (
                          <Badge color="green">🎓 Phortify eligible</Badge>
                        )}
                        {(app.ScholarshipAwarded || app.scholarshipAwarded) &&
                          (app.ScholarshipAwarded || app.scholarshipAwarded) !==
                            'None' && (
                            <Badge color="blue">
                              ✅{' '}
                              {app.ScholarshipAwarded || app.scholarshipAwarded}
                            </Badge>
                          )}
                      </div>
                      <div className="text-xs text-gray-500 truncate">
                        {app.Email || app.email} ·{' '}
                        {app.ApplicationDate || app.date}
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5 flex flex-wrap gap-x-3">
                        {(app.StudentType || app.studentType) && (
                          <span>🎯 {app.StudentType || app.studentType}</span>
                        )}
                        {(app.Nationality || app.nationality) && (
                          <span>🌍 {app.Nationality || app.nationality}</span>
                        )}
                        {(app.CGPA || app.cgpa) && (
                          <span>📊 CGPA {app.CGPA || app.cgpa}</span>
                        )}
                        {(app.Degree || app.degree) && (
                          <span>🎓 {app.Degree || app.degree}</span>
                        )}
                        {(app.Gender || app.gender) && (
                          <span>👤 {app.Gender || app.gender}</span>
                        )}
                      </div>
                      {(app.Notes || app.notes) && (
                        <div className="text-xs text-gray-400 mt-1 italic">
                          {app.Notes || app.notes}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      <div className="flex gap-1">
                        <button
                          onClick={() => {
                            setEditingId(app.ID);
                            setEditApp({ ...app });
                            setShowForm(false);
                          }}
                          className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-500 hover:bg-gray-50"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => deleteApplicant(app.ID)}
                          className="text-xs px-2 py-1 rounded border border-red-100 text-red-400 hover:bg-red-50"
                        >
                          🗑️
                        </button>
                      </div>
                      <div className="flex gap-1 flex-wrap justify-end mt-1">
                        {STATUSES.filter(
                          (s) => s !== (app.Status || app.status)
                        ).map((s) => (
                          <button
                            key={s}
                            onClick={() => updateStatus(app, s)}
                            className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50 whitespace-nowrap"
                          >
                            → {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* STUDENTS LIST */}
        {view === 'students' && !curStudent && !printStudent && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold text-gray-700">
                Enrolled Students ({students.length})
              </h2>
              <div className="flex gap-2 flex-wrap justify-end">
                <button
                  onClick={syncEnrolled}
                  className="text-xs px-3 py-1.5 rounded-lg border border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-medium"
                >
                  🔄 Sync enrolled
                </button>
                <button
                  onClick={syncProfileData}
                  className="text-xs px-3 py-1.5 rounded-lg border border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-medium"
                >
                  🔄 Sync profile data
                </button>
                <button
                  onClick={clearAllStudents}
                  className="text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 font-medium"
                >
                  🗑️ Clear students
                </button>
                <button
                  onClick={nuclearReset}
                  className="text-xs px-3 py-1.5 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 font-medium"
                >
                  ⚠️ Reset all data
                </button>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-3 mb-4 flex flex-wrap gap-3 items-center">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Sort by date:</span>
                <button
                  onClick={() =>
                    setStudentSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
                  }
                  className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium"
                >
                  {studentSortDir === 'asc'
                    ? '↑ Oldest first'
                    : '↓ Newest first'}
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Student type:</span>
                <select
                  className="border rounded-lg px-2 py-1.5 text-xs"
                  value={studentFilterType}
                  onChange={(e) => setStudentFilterType(e.target.value)}
                >
                  <option value="all">All types</option>
                  <option>MSPE</option>
                  <option>RADMEP+</option>
                  <option>Guest student</option>
                  <option>Internship student</option>
                  <option>Exchange student</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">Cohort:</span>
                <select
                  className="border rounded-lg px-2 py-1.5 text-xs"
                  value={studentFilterDate}
                  onChange={(e) => setStudentFilterDate(e.target.value)}
                >
                  <option value="all">All cohorts</option>
                  {[...new Set(students.map((s) => s.EnrolmentDate))]
                    .sort()
                    .map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                </select>
              </div>
              {(studentFilterType !== 'all' || studentFilterDate !== 'all') && (
                <button
                  onClick={() => {
                    setStudentFilterType('all');
                    setStudentFilterDate('all');
                  }}
                  className="text-xs text-indigo-500 hover:underline"
                >
                  ✕ Clear filters
                </button>
              )}
            </div>
            {(() => {
              const fs = students
                .filter(
                  (s) =>
                    studentFilterType === 'all' ||
                    (s.StudentType || '') === studentFilterType
                )
                .filter(
                  (s) =>
                    studentFilterDate === 'all' ||
                    s.EnrolmentDate === studentFilterDate
                )
                .sort((a, b) =>
                  studentSortDir === 'asc'
                    ? new Date(a.EnrolmentDate || 0) -
                      new Date(b.EnrolmentDate || 0)
                    : new Date(b.EnrolmentDate || 0) -
                      new Date(a.EnrolmentDate || 0)
                );
              return fs.length === 0 ? (
                <div className="bg-white rounded-xl border-2 border-dashed border-gray-200 p-10 text-center text-gray-400">
                  <div className="text-3xl mb-2">🎓</div>
                  <p>No students match the current filters.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {fs.map((s) => {
                    const isExchange = s.StudentType === 'Exchange student';
                    const maxECTS = isExchange ? 30 : 120;
                    const passed = isExchange
                      ? (s.exchangeCourses || [])
                          .filter((c) => c.status === 'Passed')
                          .reduce((sum, c) => sum + Number(c.ects), 0)
                      : s.courses
                          .filter((c) => c.status === 'Passed')
                          .reduce((sum, c) => sum + c.ects, 0);
                    const pct =
                      Math.min(100, Math.round((passed / maxECTS) * 100)) || 0;
                    return (
                      <div
                        key={s.ID}
                        className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:border-indigo-300 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div
                            className="flex-1 cursor-pointer"
                            onClick={() => setSelectedStudent(s.ID)}
                          >
                            <div className="font-semibold text-gray-800">
                              {s.Name}
                            </div>
                            <div className="text-xs text-gray-500">
                              {s.Email} · Enrolled: {s.EnrolmentDate}
                            </div>
                            <div className="text-xs text-gray-400 mt-0.5 flex gap-x-2 flex-wrap">
                              {s.StudentType && <span>🎯 {s.StudentType}</span>}
                              {s.Nationality && <span>🌍 {s.Nationality}</span>}
                              {s.Degree && <span>🎓 {s.Degree}</span>}
                              {s.CGPA && <span>📊 CGPA {s.CGPA}</span>}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1 ml-3">
                            <div className="flex items-center gap-1">
                              <Badge color="purple">{s.Status}</Badge>
                              <button
                                onClick={() => deleteStudent(s.ID)}
                                className="text-xs px-2 py-1 rounded border border-red-100 text-red-400 hover:bg-red-50"
                              >
                                🗑️
                              </button>
                            </div>
                            <span
                              className="text-xs text-indigo-500 cursor-pointer"
                              onClick={() => setSelectedStudent(s.ID)}
                            >
                              View curriculum →
                            </span>
                          </div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>ECTS Passed</span>
                          <span>
                            {passed} / {maxECTS} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-1.5">
                          <div
                            className="bg-indigo-500 h-1.5 rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}

        {view === 'students' &&
          curStudent &&
          !printStudent &&
          (curStudent.StudentType === 'MSPE' ||
          curStudent.StudentType === '' ||
          !curStudent.StudentType ? (
            <CurriculumView
              student={curStudent}
              onBack={() => setSelectedStudent(null)}
              onUpdate={updateStudent}
              onPrint={() => setPrintStudent(curStudent)}
            />
          ) : (
            <ExchangeCurriculumView
              student={curStudent}
              onBack={() => setSelectedStudent(null)}
              onUpdate={updateStudent}
              onPrint={() => setPrintStudent(curStudent)}
            />
          ))}
        {view === 'students' && printStudent && (
          <TranscriptView
            student={printStudent}
            onBack={() => setPrintStudent(null)}
          />
        )}
        {view === 'resits' && <ResitView students={students} />}
        {view === 'mobility' && <MobilityView students={students} />}
      </div>
    </div>
  );
}

function ExchangeCurriculumView({ student, onBack, onUpdate, onPrint }) {
  const [s, setS] = useState(student);
  const commit = (updated) => {
    setS(updated);
    onUpdate(updated);
  };
  const [showMSPEPicker, setShowMSPEPicker] = useState(false);
  const [newCourse, setNewCourse] = useState({
    name: '',
    ects: '',
    status: 'Planned',
    grade: '',
  });

  const isExchangeType = student.StudentType === 'Exchange student';
  const courses = s.exchangeCourses || [];
  const totalECTS = courses.reduce((sum, c) => sum + Number(c.ects), 0);
  const passedECTS = courses
    .filter((c) => c.status === 'Passed')
    .reduce((sum, c) => sum + Number(c.ects), 0);
  const pct = isExchangeType
    ? Math.min(100, Math.round((totalECTS / 30) * 100))
    : Math.min(100, Math.round((passedECTS / totalECTS) * 100)) || 0;
  const overLimit = isExchangeType && totalECTS > 30;

  // 75% MSPE course check for exchange students
  const allMSPENames = new Set(
    [
      ...PROG.compulsoryY1,
      ...PROG.compulsoryY2,
      ...PROG.thesis,
      ...PROG.ape,
      ...PROG.mdeModules.flatMap((m) => m.courses),
    ].map((c) => c.name)
  );
  const mspeECTS = courses
    .filter((c) => allMSPENames.has(c.name))
    .reduce((sum, c) => sum + Number(c.ects), 0);
  const mspeRatio =
    totalECTS > 0 ? Math.round((mspeECTS / totalECTS) * 100) : 0;
  const mspePctOk = !isExchangeType || totalECTS === 0 || mspeRatio >= 75;

  const allMSPECourses = [
    ...PROG.compulsoryY1,
    ...PROG.compulsoryY2,
    ...PROG.thesis,
    ...PROG.ape,
    ...PROG.mdeModules.flatMap((m) => m.courses),
  ];

  const addCustomCourse = () => {
    if (!newCourse.name || !newCourse.ects) return;
    const updated = [
      ...courses,
      { ...newCourse, ects: Number(newCourse.ects), id: Date.now() },
    ];
    commit({ ...s, exchangeCourses: updated });
    setNewCourse({ name: '', ects: '', status: 'Planned', grade: '' });
  };

  const addMSPECourse = (c) => {
    if (courses.find((x) => x.name === c.name)) return;
    commit({
      ...s,
      exchangeCourses: [
        ...courses,
        {
          name: c.name,
          ects: c.ects,
          status: 'Planned',
          grade: '',
          id: Date.now(),
        },
      ],
    });
  };

  const removeCourse = (id) =>
    commit({ ...s, exchangeCourses: courses.filter((c) => c.id !== id) });

  const updateCourse = (id, field, val) => {
    commit({
      ...s,
      exchangeCourses: courses.map((c) =>
        c.id === id ? { ...c, [field]: val } : c
      ),
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="text-indigo-600 text-xs hover:underline"
        >
          ← Back to students
        </button>
        <button
          onClick={onPrint}
          className="text-xs px-3 py-1.5 rounded-lg border border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-medium"
        >
          🖨️ Print transcript
        </button>
      </div>

      {/* Student header */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4 shadow-sm">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="font-bold text-gray-800 text-base">{s.Name}</div>
              <Badge color="blue">Exchange student</Badge>
            </div>
            <div className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
              {s.Email} · Enrolled:
              <input
                type="date"
                className="border rounded px-1.5 py-0.5 text-xs"
                value={s.EnrolmentDate || ''}
                onChange={(e) =>
                  commit({ ...s, EnrolmentDate: e.target.value })
                }
                min="2000-01-01"
                max="2099-12-31"
              />
            </div>
            <div className="text-xs text-gray-400 mt-0.5 flex gap-x-2 flex-wrap">
              {s.Nationality && <span>🌍 {s.Nationality}</span>}
              {s.Degree && <span>🎓 {s.Degree}</span>}
              {s.CGPA && <span>📊 CGPA {s.CGPA}</span>}
            </div>
          </div>
          <div className="flex gap-3 text-center">
            <div>
              <div className="text-lg font-bold text-indigo-600">
                {passedECTS}
              </div>
              <div className="text-xs text-gray-400">Passed</div>
            </div>
            <div>
              <div
                className={`text-lg font-bold ${
                  overLimit
                    ? 'text-red-500'
                    : isExchangeType && totalECTS === 30
                    ? 'text-green-600'
                    : 'text-gray-700'
                }`}
              >
                {totalECTS}
              </div>
              <div className="text-xs text-gray-400">Assigned</div>
            </div>
            {isExchangeType && (
              <div>
                <div className="text-lg font-bold text-gray-400">30</div>
                <div className="text-xs text-gray-400">Max ECTS</div>
              </div>
            )}
          </div>
        </div>

        {/* ECTS bar — only show cap for exchange students */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>
              {isExchangeType
                ? 'ECTS cap (max 30 per semester)'
                : 'ECTS progress'}
            </span>
            <span className={overLimit ? 'text-red-500 font-bold' : ''}>
              {isExchangeType
                ? `${totalECTS} / 30${overLimit ? ' ⚠️ Over limit!' : ''}`
                : `${passedECTS} passed of ${totalECTS} assigned`}
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${
                overLimit
                  ? 'bg-red-500'
                  : isExchangeType && totalECTS === 30
                  ? 'bg-green-500'
                  : 'bg-indigo-500'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* 75% MSPE rule check */}
        {isExchangeType && totalECTS > 0 && (
          <div
            className={`mt-2 rounded-lg px-3 py-2 text-xs font-medium flex items-center gap-2 ${
              mspePctOk
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-orange-50 text-orange-700 border border-orange-200'
            }`}
          >
            <span>{mspePctOk ? '✅' : '⚠️'}</span>
            <span>
              MSPE courses: {mspeECTS} / {totalECTS} ECTS ({mspeRatio}%) —
              minimum 75% required
              {mspePctOk
                ? ''
                : ' · ' +
                  Math.ceil(totalECTS * 0.75 - mspeECTS) +
                  ' more ECTS needed from MSPE list'}
            </span>
          </div>
        )}

        {/* Semester & enrolment year */}
        <div className="mt-3 pt-3 border-t border-gray-100 flex gap-4 flex-wrap">
          <div>
            <div className="text-xs font-medium text-gray-600 mb-1">
              Semester
            </div>
            <select
              className="border rounded-lg px-3 py-1.5 text-xs"
              value={s.exchangeSemester || ''}
              onChange={(e) =>
                commit({ ...s, exchangeSemester: e.target.value })
              }
            >
              <option value="">— Select —</option>
              <option>SEM1</option>
              <option>SEM2</option>
              <option>SEM3</option>
              <option>SEM4</option>
            </select>
          </div>
          <div>
            <div className="text-xs font-medium text-gray-600 mb-1">
              Academic year
            </div>
            <select
              className="border rounded-lg px-3 py-1.5 text-xs"
              value={s.enrolmentYear || '2025-2026'}
              onChange={(e) => commit({ ...s, enrolmentYear: e.target.value })}
            >
              {ACADEMIC_YEARS.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Course list */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-4">
        <div className="px-4 py-3 bg-blue-50 border-b border-blue-100 flex justify-between items-center">
          <span className="font-semibold text-blue-800 text-sm">
            Courses ({courses.length})
          </span>
          <button
            onClick={() => setShowMSPEPicker(!showMSPEPicker)}
            className="text-xs px-3 py-1 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-100 font-medium"
          >
            {showMSPEPicker ? '✕ Close MSPE list' : '+ Pick from MSPE list'}
          </button>
        </div>

        {/* MSPE picker */}
        {showMSPEPicker && (
          <div className="border-b border-blue-100 bg-blue-50 p-3 max-h-48 overflow-y-auto">
            <div className="text-xs text-blue-600 font-medium mb-2">
              Click a course to add it:
            </div>
            <div className="space-y-1">
              {allMSPECourses
                .filter((c) => !courses.find((x) => x.name === c.name))
                .map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between px-2 py-1.5 bg-white rounded border border-blue-100 hover:border-blue-300 cursor-pointer"
                    onClick={() => addMSPECourse(c)}
                  >
                    <span className="text-xs text-gray-700">{c.name}</span>
                    <span className="text-xs font-bold text-indigo-600 ml-2 whitespace-nowrap">
                      + {c.ects} ECTS
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Add custom course */}
        <div className="p-3 border-b border-gray-100 bg-gray-50">
          <div className="text-xs font-medium text-gray-600 mb-2">
            Add custom course:
          </div>
          <div className="flex gap-2 flex-wrap">
            <input
              className="border rounded-lg px-2 py-1.5 text-xs flex-1 min-w-32"
              placeholder="Course name *"
              value={newCourse.name}
              onChange={(e) =>
                setNewCourse((p) => ({ ...p, name: e.target.value }))
              }
            />
            <input
              className="border rounded-lg px-2 py-1.5 text-xs w-20"
              placeholder="ECTS *"
              type="number"
              min="1"
              max="30"
              value={newCourse.ects}
              onChange={(e) =>
                setNewCourse((p) => ({ ...p, ects: e.target.value }))
              }
            />
            <select
              className="border rounded-lg px-2 py-1.5 text-xs"
              value={newCourse.status}
              onChange={(e) =>
                setNewCourse((p) => ({ ...p, status: e.target.value }))
              }
            >
              {COURSE_STATUSES.map((st) => (
                <option key={st}>{st}</option>
              ))}
            </select>
            <button
              onClick={addCustomCourse}
              className="bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-indigo-700"
            >
              Add
            </button>
          </div>
        </div>

        {/* Course rows */}
        {courses.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-xs">
            No courses added yet. Add custom courses or pick from the MSPE list
            above.
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {courses.map((c) => {
              const isMSPE = allMSPENames.has(c.name);
              return (
                <div
                  key={c.id}
                  className="flex items-center gap-3 px-4 py-2 flex-wrap"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-medium text-gray-800 truncate">
                        {c.name}
                      </span>
                      {isExchangeType && (
                        <span
                          className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                            isMSPE
                              ? 'bg-indigo-100 text-indigo-600'
                              : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          {isMSPE ? 'MSPE' : 'custom'}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-400">{c.ects} ECTS</div>
                  </div>
                  <select
                    value={c.status}
                    onChange={(e) =>
                      updateCourse(c.id, 'status', e.target.value)
                    }
                    className={`border rounded-lg px-2 py-1 text-xs font-medium ${
                      COURSE_STATUS_COLORS[c.status] ||
                      'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {COURSE_STATUSES.map((st) => (
                      <option key={st}>{st}</option>
                    ))}
                  </select>
                  <input
                    placeholder="Grade /20"
                    value={c.grade || ''}
                    onChange={(e) =>
                      updateCourse(c.id, 'grade', e.target.value)
                    }
                    className="border rounded-lg px-2 py-1 text-xs w-20"
                  />
                  <button
                    onClick={() => removeCourse(c.id)}
                    className="text-xs px-2 py-1 rounded border border-red-100 text-red-400 hover:bg-red-50"
                  >
                    🗑️
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Mobility section — reuse same mobility fields */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="text-xs font-semibold text-gray-600 mb-3">
          ✈️ Mobility / Exchange details
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-400 block mb-1">
              Destination
            </label>
            <select
              className="border rounded-lg px-3 py-2 text-xs w-full"
              value={s.exDestination || ''}
              onChange={(e) => commit({ ...s, exDestination: e.target.value })}
            >
              <option value="">— Select —</option>
              <option>Belgium</option>
              <option>EU</option>
              <option>Non-EU</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1">
              Agreement signed
            </label>
            <select
              className="border rounded-lg px-3 py-2 text-xs w-full"
              value={s.exAgreement || ''}
              onChange={(e) => commit({ ...s, exAgreement: e.target.value })}
            >
              <option value="">— Select —</option>
              <option>Yes</option>
              <option>No</option>
              <option>Pending</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1">Grant</label>
            <select
              className="border rounded-lg px-3 py-2 text-xs w-full"
              value={s.exGrant || ''}
              onChange={(e) => commit({ ...s, exGrant: e.target.value })}
            >
              <option value="">— Select —</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1">
              Home institution
            </label>
            <input
              className="border rounded-lg px-3 py-2 text-xs w-full"
              placeholder="Student's home institution"
              value={s.exHomeInstitution || ''}
              onChange={(e) =>
                commit({ ...s, exHomeInstitution: e.target.value })
              }
            />
          </div>
          <div className="col-span-2">
            <label className="text-xs text-gray-400 block mb-1">
              Contact person
            </label>
            <input
              className="border rounded-lg px-3 py-2 text-xs w-full"
              placeholder="Contact person at home institution"
              value={s.exContact || ''}
              onChange={(e) => commit({ ...s, exContact: e.target.value })}
            />
          </div>
          <div className="col-span-2">
            <label className="text-xs text-gray-400 block mb-1">Notes</label>
            <textarea
              className="border rounded-lg px-3 py-2 text-xs w-full h-16 resize-none"
              value={s.exNotes || ''}
              onChange={(e) => commit({ ...s, exNotes: e.target.value })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CurriculumView({ student, onBack, onUpdate, onPrint }) {
  const [s, setS] = useState(student);
  const reqs = getReqs(s.internship);
  const commit = (updated) => {
    setS(updated);
    onUpdate(updated);
  };

  const setInternship = (val) => {
    const base = s.courses.filter((c) => c.type !== 'internship');
    const add = [];
    if (val === 'long' || val === 'both')
      add.push({
        name: 'Long Internship in Photonics',
        ects: 10,
        type: 'internship',
        year: 2,
        status: 'Planned',
        grade: '',
      });
    if (val === 'short' || val === 'both')
      add.push({
        name: 'Short Internship in Photonics',
        ects: 5,
        type: 'internship',
        year: 2,
        status: 'Planned',
        grade: '',
      });
    commit({ ...s, internship: val, courses: [...base, ...add] });
  };

  const toggleElective = (course, type) => {
    const exists = s.courses.find((c) => c.name === course.name);
    const year = type === 'mde' ? 2 : 1;
    const updated = exists
      ? s.courses.filter((c) => c.name !== course.name)
      : [
          ...s.courses,
          {
            name: course.name,
            ects: course.ects,
            type,
            year,
            status: 'Planned',
            grade: '',
          },
        ];
    commit({ ...s, courses: updated });
  };

  const updateCourse = (name, field, val) => {
    commit({
      ...s,
      courses: s.courses.map((c) =>
        c.name === name ? { ...c, [field]: val } : c
      ),
    });
  };

  const apeECTS = s.courses
    .filter((c) => c.type === 'ape')
    .reduce((sum, c) => sum + c.ects, 0);
  const mdeECTS = s.courses
    .filter((c) => c.type === 'mde')
    .reduce((sum, c) => sum + c.ects, 0);
  const apeSurplus = Math.max(0, apeECTS - reqs.ape);
  const mdeEffective = mdeECTS + apeSurplus;
  const apeOk = apeECTS >= reqs.ape;
  const mdeOk = mdeEffective >= reqs.mde;
  const passedECTS = s.courses
    .filter((c) => c.status === 'Passed')
    .reduce((sum, c) => sum + c.ects, 0);
  const totalAssigned = s.courses.reduce((sum, c) => sum + c.ects, 0);
  const totalOk = totalAssigned === 120;
  const [tab, setTab] = useState('overview');

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="text-indigo-600 text-xs hover:underline"
        >
          ← Back to students
        </button>
        <button
          onClick={onPrint}
          className="text-xs px-3 py-1.5 rounded-lg border border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-medium"
        >
          🖨️ Print transcript
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4 shadow-sm">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <div className="font-bold text-gray-800 text-base">{s.Name}</div>
            <div className="text-xs text-gray-500 flex items-center gap-2">
              {s.Email} · Enrolled:
              <input
                type="date"
                className="border rounded px-1.5 py-0.5 text-xs"
                value={s.EnrolmentDate || ''}
                onChange={(e) =>
                  commit({ ...s, EnrolmentDate: e.target.value })
                }
                min="2000-01-01"
                max="2099-12-31"
              />
            </div>
            <div className="text-xs text-gray-400 mt-0.5 flex gap-x-2 flex-wrap">
              {s.StudentType && <span>🎯 {s.StudentType}</span>}
              {s.Nationality && <span>🌍 {s.Nationality}</span>}
              {s.Degree && <span>🎓 {s.Degree}</span>}
              {s.CGPA && <span>📊 CGPA {s.CGPA}</span>}
            </div>
          </div>
          <div className="flex gap-3 text-center">
            <div>
              <div className="text-lg font-bold text-indigo-600">
                {passedECTS}
              </div>
              <div className="text-xs text-gray-400">Passed</div>
            </div>
            <div>
              <div className="text-lg font-bold text-gray-700">
                {totalAssigned}
              </div>
              <div className="text-xs text-gray-400">Assigned</div>
            </div>
            <div>
              <div
                className={`text-lg font-bold ${
                  totalOk ? 'text-green-600' : 'text-orange-500'
                }`}
              >
                120
              </div>
              <div className="text-xs text-gray-400">Required</div>
            </div>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="text-xs font-medium text-gray-600 mb-2">
            MA1 starts in academic year:
          </div>
          <select
            className="border rounded-lg px-3 py-1.5 text-xs"
            value={s.enrolmentYear || '2025-2026'}
            onChange={(e) => commit({ ...s, enrolmentYear: e.target.value })}
          >
            {ACADEMIC_YEARS.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="text-xs font-medium text-gray-600 mb-2">
            Internship choice:
          </div>
          <div className="flex gap-2 flex-wrap">
            {[
              ['none', 'None'],
              ['long', 'Long (10 ECTS)'],
              ['short', 'Short (5 ECTS)'],
              ['both', 'Both (15 ECTS)'],
            ].map(([val, label]) => (
              <button
                key={val}
                onClick={() => setInternship(val)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                  s.internship === val
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-3 gap-2 text-xs">
          <div
            className={`rounded-lg p-2 text-center ${
              apeOk
                ? 'bg-green-50 text-green-700'
                : 'bg-orange-50 text-orange-700'
            }`}
          >
            <div className="font-bold">
              {apeECTS} / {reqs.ape}
            </div>
            <div>Photonics Electives</div>
          </div>
          <div
            className={`rounded-lg p-2 text-center ${
              mdeOk
                ? 'bg-green-50 text-green-700'
                : 'bg-orange-50 text-orange-700'
            }`}
          >
            <div className="font-bold">
              {mdeEffective} / {reqs.mde}
            </div>
            <div>Engineering Electives</div>
            {apeSurplus > 0 && (
              <div className="text-xs opacity-75">
                incl. {apeSurplus} from APE
              </div>
            )}
          </div>
          <div
            className={`rounded-lg p-2 text-center ${
              totalOk
                ? 'bg-green-50 text-green-700'
                : 'bg-orange-50 text-orange-700'
            }`}
          >
            <div className="font-bold">{totalAssigned} / 120</div>
            <div>Total ECTS</div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {[
          ['overview', '📊 Overview'],
          ['compulsory', '📋 Compulsory'],
          ['ape', '🔬 Photonics Electives'],
          ['mde', '⚙️ Engineering Electives'],
        ].map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
              tab === k
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-2">
          {s.courses.length === 0 ? (
            <div className="bg-white rounded-xl border-2 border-dashed border-gray-200 p-8 text-center text-gray-400 text-xs">
              No courses assigned yet.
            </div>
          ) : (
            s.courses.map((c) => (
              <CourseRow
                key={c.name}
                course={c}
                onChange={(f, v) => updateCourse(c.name, f, v)}
              />
            ))
          )}
        </div>
      )}

      {tab === 'compulsory' && (
        <div className="space-y-2">
          <div className="text-xs text-gray-400 mb-2 px-1">
            All compulsory courses are pre-assigned. Update status and grades
            below.
          </div>
          {s.courses
            .filter(
              (c) =>
                c.type === 'compulsory' ||
                c.type === 'thesis' ||
                c.type === 'internship'
            )
            .map((c) => (
              <CourseRow
                key={c.name}
                course={c}
                onChange={(f, v) => updateCourse(c.name, f, v)}
              />
            ))}
        </div>
      )}

      {tab === 'ape' && (
        <div>
          <div
            className={`rounded-xl p-3 mb-4 text-xs font-medium ${
              apeOk
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-orange-50 text-orange-700 border border-orange-200'
            }`}
          >
            {apeOk
              ? `✅ APE requirement met (${apeECTS} / ${reqs.ape} ECTS)`
              : `⚠️ Select ${
                  reqs.ape - apeECTS
                } more ECTS of Photonics Electives (${apeECTS} / ${reqs.ape})`}
          </div>
          <div className="space-y-1">
            {PROG.ape.map((c) => {
              const enrolled = s.courses.find((x) => x.name === c.name);
              return (
                <div
                  key={c.name}
                  className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
                >
                  <div className="flex items-center gap-3 px-4 py-2">
                    <input
                      type="checkbox"
                      checked={!!enrolled}
                      onChange={() => toggleElective(c, 'ape')}
                      className="rounded"
                    />
                    <span
                      className={`flex-1 text-xs ${
                        enrolled ? 'text-gray-800 font-medium' : 'text-gray-500'
                      }`}
                    >
                      {c.name}
                    </span>
                    <span className="text-xs font-bold text-indigo-600">
                      {c.ects} ECTS
                    </span>
                  </div>
                  {enrolled && (
                    <div className="px-4 pb-2 pt-2 flex gap-2 border-t border-gray-50">
                      <select
                        value={enrolled.year}
                        onChange={(e) =>
                          updateCourse(c.name, 'year', Number(e.target.value))
                        }
                        className="border rounded px-2 py-1 text-xs"
                      >
                        <option value={1}>MA1</option>
                        <option value={2}>MA2</option>
                      </select>
                      <select
                        value={enrolled.status}
                        onChange={(e) =>
                          updateCourse(c.name, 'status', e.target.value)
                        }
                        className="border rounded px-2 py-1 text-xs"
                      >
                        {COURSE_STATUSES.map((st) => (
                          <option key={st}>{st}</option>
                        ))}
                      </select>
                      <input
                        placeholder="Grade /20"
                        value={enrolled.grade}
                        onChange={(e) =>
                          updateCourse(c.name, 'grade', e.target.value)
                        }
                        className="border rounded px-2 py-1 text-xs w-24"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'mde' && (
        <div>
          <div
            className={`rounded-xl p-3 mb-4 text-xs font-medium ${
              mdeOk
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-orange-50 text-orange-700 border border-orange-200'
            }`}
          >
            {mdeOk
              ? `✅ MDE requirement met (${mdeEffective} / ${reqs.mde} ECTS${
                  apeSurplus > 0 ? `, incl. ${apeSurplus} from APE` : ''
                })`
              : `⚠️ Select ${
                  reqs.mde - mdeEffective
                } more ECTS (${mdeEffective} / ${reqs.mde}${
                  apeSurplus > 0 ? `, incl. ${apeSurplus} from APE` : ''
                })`}
          </div>
          <div className="space-y-3">
            {PROG.mdeModules.map((mod) => (
              <div
                key={mod.module}
                className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
              >
                <div className="px-4 py-2 bg-green-50 border-b border-green-100 flex justify-between items-center">
                  <span className="font-semibold text-green-800 text-xs">
                    Module {mod.module}
                  </span>
                  <span className="text-xs text-green-600">
                    {mod.courses
                      .filter((c) => s.courses.find((x) => x.name === c.name))
                      .reduce((sum, c) => sum + c.ects, 0)}{' '}
                    ECTS selected
                  </span>
                </div>
                {mod.courses.map((c) => {
                  const enrolled = s.courses.find((x) => x.name === c.name);
                  return (
                    <div
                      key={c.name}
                      className="border-b border-gray-50 last:border-0"
                    >
                      <div className="flex items-center gap-3 px-4 py-2">
                        <input
                          type="checkbox"
                          checked={!!enrolled}
                          onChange={() => toggleElective(c, 'mde')}
                          className="rounded"
                        />
                        <span
                          className={`flex-1 text-xs ${
                            enrolled
                              ? 'text-gray-800 font-medium'
                              : 'text-gray-500'
                          }`}
                        >
                          {c.name}
                        </span>
                        <span className="text-xs font-bold text-indigo-600">
                          {c.ects} ECTS
                        </span>
                      </div>
                      {enrolled && (
                        <div className="px-4 pb-2 pt-2 flex gap-2 border-t border-gray-50">
                          <select
                            value={enrolled.status}
                            onChange={(e) =>
                              updateCourse(c.name, 'status', e.target.value)
                            }
                            className="border rounded px-2 py-1 text-xs"
                          >
                            {COURSE_STATUSES.map((st) => (
                              <option key={st}>{st}</option>
                            ))}
                          </select>
                          <input
                            placeholder="Grade /20"
                            value={enrolled.grade}
                            onChange={(e) =>
                              updateCourse(c.name, 'grade', e.target.value)
                            }
                            className="border rounded px-2 py-1 text-xs w-24"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MOBILITY */}
      <div className="mt-6 bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="text-xs font-semibold text-gray-600 mb-3">
          ✈️ Mobility
        </div>
        {[
          ['MA1', 'ma1'],
          ['MA2', 'ma2'],
        ].map(([label, key]) => {
          const mType = s[`mobility_${key}_type`] || '';
          const set = (field, val) =>
            commit({ ...s, [`mobility_${key}_${field}`]: val });
          const get = (field) => s[`mobility_${key}_${field}`] || '';
          // MA2 supports multiple types via comma-separated string
          const isMA2 = key === 'ma2';
          const ma2Types = (s.mobility_ma2_types || '')
            .split(',')
            .filter(Boolean);
          const toggleMA2Type = (t) => {
            const next = ma2Types.includes(t)
              ? ma2Types.filter((x) => x !== t)
              : [...ma2Types, t];
            commit({ ...s, mobility_ma2_types: next.join(',') });
          };

          return (
            <div key={key} className="mb-5 last:mb-0">
              <div className="text-xs font-medium text-gray-500 mb-2">
                {label} Mobility
              </div>

              {/* MA1: single selector */}
              {!isMA2 && (
                <div className="flex gap-2 mb-3">
                  {['', 'internship', 'exchange'].map((v) => (
                    <button
                      key={v}
                      onClick={() =>
                        commit({ ...s, [`mobility_${key}_type`]: v })
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                        mType === v
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
                      }`}
                    >
                      {v === ''
                        ? 'None'
                        : v === 'internship'
                        ? 'Internship'
                        : 'Exchange'}
                    </button>
                  ))}
                </div>
              )}

              {/* MA2: multi-select toggles */}
              {isMA2 && (
                <div className="flex gap-2 mb-3 flex-wrap">
                  <span className="text-xs text-gray-400 self-center">
                    Select all that apply:
                  </span>
                  {['internship', 'exchange'].map((v) => (
                    <button
                      key={v}
                      onClick={() => toggleMA2Type(v)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                        ma2Types.includes(v)
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
                      }`}
                    >
                      {v === 'internship' ? 'Internship' : 'Exchange'}
                    </button>
                  ))}
                  {ma2Types.length > 0 && (
                    <button
                      onClick={() => commit({ ...s, mobility_ma2_types: '' })}
                      className="text-xs text-gray-400 hover:text-gray-600"
                    >
                      ✕ Clear
                    </button>
                  )}
                </div>
              )}

              {/* Internship fields — shown for MA1 internship OR MA2 with internship selected */}
              {((!isMA2 && mType === 'internship') ||
                (isMA2 && ma2Types.includes('internship'))) && (
                <div className="mb-3">
                  {isMA2 && (
                    <div className="text-xs font-medium text-indigo-600 mb-2">
                      Internship
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">
                        Internship type
                      </label>
                      <select
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        value={get('intType')}
                        onChange={(e) => set('intType', e.target.value)}
                      >
                        <option value="">— Select —</option>
                        <option>Long (10 ECTS)</option>
                        <option>Short (5 ECTS)</option>
                        <option>Both</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">
                        Destination
                      </label>
                      <select
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        value={get('intDestination')}
                        onChange={(e) => set('intDestination', e.target.value)}
                      >
                        <option value="">— Select —</option>
                        <option>Belgium</option>
                        <option>EU</option>
                        <option>Non-EU</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">
                        Host organisation type
                      </label>
                      <select
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        value={get('intHostType')}
                        onChange={(e) => set('intHostType', e.target.value)}
                      >
                        <option value="">— Select —</option>
                        <option>HEI (Higher Education Institution)</option>
                        <option>Company</option>
                        <option>Research Institute</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">
                        Agreement signed
                      </label>
                      <select
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        value={get('intAgreement')}
                        onChange={(e) => set('intAgreement', e.target.value)}
                      >
                        <option value="">— Select —</option>
                        <option>Yes</option>
                        <option>No</option>
                        <option>Pending</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">
                        Grant
                      </label>
                      <select
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        value={get('intGrant')}
                        onChange={(e) => set('intGrant', e.target.value)}
                      >
                        <option value="">— Select —</option>
                        <option>Yes</option>
                        <option>No</option>
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-gray-400 block mb-1">
                        Host institution / company
                      </label>
                      <input
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        placeholder="Host institution or company name"
                        value={get('intHost')}
                        onChange={(e) => set('intHost', e.target.value)}
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-gray-400 block mb-1">
                        Contact person
                      </label>
                      <input
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        placeholder="Contact person at host"
                        value={get('intContact')}
                        onChange={(e) => set('intContact', e.target.value)}
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-gray-400 block mb-1">
                        Notes
                      </label>
                      <textarea
                        className="border rounded-lg px-3 py-1.5 text-xs w-full h-12 resize-none"
                        value={get('intNotes')}
                        onChange={(e) => set('intNotes', e.target.value)}
                      />
                    </div>
                    {get('intType') && (
                      <div
                        className={`col-span-2 rounded-lg px-3 py-1.5 text-xs font-medium flex items-center gap-2 ${
                          get('intAgreement') === 'Yes'
                            ? 'bg-green-50 text-green-700 border border-green-200'
                            : get('intAgreement') === 'Pending'
                            ? 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                            : 'bg-orange-50 text-orange-700 border border-orange-200'
                        }`}
                      >
                        <span>
                          {get('intAgreement') === 'Yes'
                            ? '✅'
                            : get('intAgreement') === 'Pending'
                            ? '⏳'
                            : '⚠️'}
                        </span>
                        <span>
                          {get('intType')} ·{' '}
                          {get('intDestination') || 'destination TBD'}
                          {get('intAgreement')
                            ? ' · Agreement: ' + get('intAgreement')
                            : ''}{' '}
                          {get('intGrant') ? '· Grant: ' + get('intGrant') : ''}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Exchange fields — shown for MA1 exchange OR MA2 with exchange selected */}
              {((!isMA2 && mType === 'exchange') ||
                (isMA2 && ma2Types.includes('exchange'))) && (
                <div
                  className={
                    isMA2 && ma2Types.includes('internship')
                      ? 'mt-3 pt-3 border-t border-gray-100'
                      : ''
                  }
                >
                  {isMA2 && (
                    <div className="text-xs font-medium text-indigo-600 mb-2">
                      Exchange
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">
                        Semester
                      </label>
                      <select
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        value={get('exSemester')}
                        onChange={(e) => set('exSemester', e.target.value)}
                      >
                        <option value="">— Select —</option>
                        <option>SEM3</option>
                        <option>SEM4</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">
                        Destination
                      </label>
                      <select
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        value={get('exDestination')}
                        onChange={(e) => set('exDestination', e.target.value)}
                      >
                        <option value="">— Select —</option>
                        <option>Belgium</option>
                        <option>EU</option>
                        <option>Non-EU</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">
                        Agreement signed
                      </label>
                      <select
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        value={get('exAgreement')}
                        onChange={(e) => set('exAgreement', e.target.value)}
                      >
                        <option value="">— Select —</option>
                        <option>Yes</option>
                        <option>No</option>
                        <option>Pending</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">
                        Grant
                      </label>
                      <select
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        value={get('exGrant')}
                        onChange={(e) => set('exGrant', e.target.value)}
                      >
                        <option value="">— Select —</option>
                        <option>Yes</option>
                        <option>No</option>
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-gray-400 block mb-1">
                        Host institution
                      </label>
                      <input
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        placeholder="Host institution name"
                        value={get('exHost')}
                        onChange={(e) => set('exHost', e.target.value)}
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-gray-400 block mb-1">
                        Contact person
                      </label>
                      <input
                        className="border rounded-lg px-3 py-1.5 text-xs w-full"
                        placeholder="Contact person"
                        value={get('exContact')}
                        onChange={(e) => set('exContact', e.target.value)}
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-gray-400 block mb-1">
                        Notes
                      </label>
                      <textarea
                        className="border rounded-lg px-3 py-1.5 text-xs w-full h-12 resize-none"
                        value={get('exNotes')}
                        onChange={(e) => set('exNotes', e.target.value)}
                      />
                    </div>
                    {get('exSemester') && (
                      <div
                        className={`col-span-2 rounded-lg px-3 py-1.5 text-xs font-medium flex items-center gap-2 ${
                          get('exAgreement') === 'Yes'
                            ? 'bg-green-50 text-green-700 border border-green-200'
                            : get('exAgreement') === 'Pending'
                            ? 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                            : 'bg-orange-50 text-orange-700 border border-orange-200'
                        }`}
                      >
                        <span>
                          {get('exAgreement') === 'Yes'
                            ? '✅'
                            : get('exAgreement') === 'Pending'
                            ? '⏳'
                            : '⚠️'}
                        </span>
                        <span>
                          Exchange · {get('exSemester')} ·{' '}
                          {get('exDestination') || 'destination TBD'}
                          {get('exAgreement')
                            ? ' · Agreement: ' + get('exAgreement')
                            : ''}
                          {get('exGrant') ? ' · Grant: ' + get('exGrant') : ''}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {key === 'ma1' && (
                <div className="border-t border-gray-100 mt-4" />
              )}
            </div>
          );
        })}
      </div>

      {/* THESIS DETAILS */}
      <div className="mt-6 bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <div className="text-xs font-semibold text-gray-600 mb-3">
          📝 Master Thesis Project Details
        </div>
        <div className="space-y-2">
          <input
            className="border rounded-lg px-3 py-2 text-xs w-full"
            placeholder="Thesis title"
            value={s.thesisTitle || ''}
            onChange={(e) => commit({ ...s, thesisTitle: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              className="border rounded-lg px-3 py-2 text-xs"
              placeholder="Promoter name"
              value={s.thesisPromoter || ''}
              onChange={(e) => commit({ ...s, thesisPromoter: e.target.value })}
            />
            <input
              className="border rounded-lg px-3 py-2 text-xs"
              placeholder="Supervisor name"
              value={s.thesisSupervisor || ''}
              onChange={(e) =>
                commit({ ...s, thesisSupervisor: e.target.value })
              }
            />
          </div>
          <textarea
            className="border rounded-lg px-3 py-2 text-xs w-full h-24 resize-none"
            placeholder="Abstract"
            value={s.thesisAbstract || ''}
            onChange={(e) => commit({ ...s, thesisAbstract: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}

function CourseRow({ course, onChange }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-3 flex items-center gap-3 flex-wrap">
      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium text-gray-800 truncate">
          {course.name}
        </div>
        <div className="text-xs text-gray-400">
          {course.ects} ECTS · {course.type} · MA{course.year}
        </div>
      </div>
      <div className="flex gap-2 items-center flex-wrap">
        <select
          value={course.status}
          onChange={(e) => onChange('status', e.target.value)}
          className={`border rounded-lg px-2 py-1 text-xs font-medium ${
            COURSE_STATUS_COLORS[course.status] || 'bg-gray-100 text-gray-600'
          }`}
        >
          {COURSE_STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <input
          placeholder="Grade /20"
          value={course.grade || ''}
          onChange={(e) => onChange('grade', e.target.value)}
          className="border rounded-lg px-2 py-1 text-xs w-24"
        />
      </div>
    </div>
  );
}

function MobilityView({ students }) {
  const [filterType, setFilterType] = useState('all');
  const [filterAgreement, setFilterAgreement] = useState('all');

  // Build mobility entries from all students
  const entries = [];
  students.forEach((s) => {
    const name = s.Name;
    const email = s.Email;
    const cohort = s.EnrolmentDate;
    const stuType = s.StudentType || 'MSPE';

    // MSPE students: check MA1 and MA2 mobility slots
    if (stuType === 'MSPE' || stuType === '' || !stuType) {
      ['ma1', 'ma2'].forEach((key) => {
        const mType = s[`mobility_${key}_type`] || '';
        const ma2Types =
          key === 'ma2'
            ? (s.mobility_ma2_types || '').split(',').filter(Boolean)
            : [];
        const year = key === 'ma1' ? 'MA1' : 'MA2';

        // internship
        if (
          (key === 'ma1' && mType === 'internship') ||
          (key === 'ma2' && ma2Types.includes('internship'))
        ) {
          entries.push({
            name,
            email,
            cohort,
            stuType,
            year,
            type: 'Internship',
            intType: s[`mobility_${key}_intType`] || '—',
            destination: s[`mobility_${key}_intDestination`] || '—',
            hostType: s[`mobility_${key}_intHostType`] || '—',
            host: s[`mobility_${key}_intHost`] || '—',
            contact: s[`mobility_${key}_intContact`] || '—',
            agreement: s[`mobility_${key}_intAgreement`] || '—',
            grant: s[`mobility_${key}_intGrant`] || '—',
          });
        }
        // exchange
        if (
          (key === 'ma1' && mType === 'exchange') ||
          (key === 'ma2' && ma2Types.includes('exchange'))
        ) {
          entries.push({
            name,
            email,
            cohort,
            stuType,
            year,
            type: 'Exchange',
            intType: s[`mobility_${key}_exSemester`] || '—',
            destination: s[`mobility_${key}_exDestination`] || '—',
            hostType: '—',
            host: s[`mobility_${key}_exHost`] || '—',
            contact: s[`mobility_${key}_exContact`] || '—',
            agreement: s[`mobility_${key}_exAgreement`] || '—',
            grant: s[`mobility_${key}_exGrant`] || '—',
          });
        }
      });
    }

    // Exchange / guest / internship / RADMEP+ students: use their exDestination etc.
    if (
      stuType === 'Exchange student' ||
      stuType === 'Guest student' ||
      stuType === 'Internship student' ||
      stuType === 'RADMEP+'
    ) {
      if (s.exDestination || s.exAgreement || s.exHost) {
        entries.push({
          name,
          email,
          cohort,
          stuType,
          year: '—',
          type:
            stuType === 'Internship student' ? 'Internship' : 'Exchange/Visit',
          intType: '—',
          destination: s.exDestination || '—',
          hostType: '—',
          host: s.exHost || s.exHomeInstitution || '—',
          contact: s.exContact || '—',
          agreement: s.exAgreement || '—',
          grant: s.exGrant || '—',
        });
      }
    }
  });

  const filtered = entries
    .filter((e) => filterType === 'all' || e.type === filterType)
    .filter(
      (e) => filterAgreement === 'all' || e.agreement === filterAgreement
    );

  const agreementColor = (a) =>
    a === 'Yes'
      ? 'text-green-600'
      : a === 'Pending'
      ? 'text-yellow-600'
      : a === 'No'
      ? 'text-red-500'
      : 'text-gray-400';

  const downloadCSV = () => {
    const rows = [
      [
        'Student',
        'Email',
        'Cohort',
        'Student Type',
        'Year',
        'Mobility Type',
        'Int. Type / Semester',
        'Destination',
        'Host Type',
        'Host Institution',
        'Contact',
        'Agreement',
        'Grant',
      ],
    ];
    filtered.forEach((e) =>
      rows.push([
        e.name,
        e.email,
        e.cohort,
        e.stuType,
        e.year,
        e.type,
        e.intType,
        e.destination,
        e.hostType,
        e.host,
        e.contact,
        e.agreement,
        e.grant,
      ])
    );
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'PRISM_Mobility.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Summary counts
  const totalInt = entries.filter((e) => e.type === 'Internship').length;
  const totalEx = entries.filter(
    (e) => e.type === 'Exchange' || e.type === 'Exchange/Visit'
  ).length;
  const pendingAgreement = entries.filter(
    (e) => e.agreement !== 'Yes' && e.agreement !== '—'
  ).length;

  return (
    <div>
      {/* Summary */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-white rounded-xl border border-gray-200 p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-indigo-600">{totalInt}</div>
          <div className="text-xs text-gray-400 mt-0.5">
            Internship placements
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-blue-500">{totalEx}</div>
          <div className="text-xs text-gray-400 mt-0.5">
            Exchange placements
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-3 text-center shadow-sm">
          <div
            className={`text-2xl font-bold ${
              pendingAgreement > 0 ? 'text-orange-500' : 'text-green-500'
            }`}
          >
            {pendingAgreement}
          </div>
          <div className="text-xs text-gray-400 mt-0.5">
            Agreements pending / missing
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-3 mb-4 flex flex-wrap gap-3 items-center justify-between">
        <div className="flex gap-3 flex-wrap items-center">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Type:</span>
            <select
              className="border rounded-lg px-2 py-1.5 text-xs"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All</option>
              <option value="Internship">Internship</option>
              <option value="Exchange">Exchange</option>
              <option value="Exchange/Visit">Exchange/Visit</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Agreement:</span>
            <select
              className="border rounded-lg px-2 py-1.5 text-xs"
              value={filterAgreement}
              onChange={(e) => setFilterAgreement(e.target.value)}
            >
              <option value="all">All</option>
              <option value="Yes">Signed</option>
              <option value="Pending">Pending</option>
              <option value="No">Not signed</option>
            </select>
          </div>
        </div>
        <button
          onClick={downloadCSV}
          disabled={filtered.length === 0}
          className="text-xs px-3 py-1.5 rounded-lg border border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-medium disabled:opacity-40"
        >
          ⬇️ Download CSV
        </button>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border-2 border-dashed border-gray-200 p-10 text-center text-gray-400">
          <div className="text-3xl mb-2">✈️</div>
          <p className="font-medium">No mobility placements recorded yet.</p>
          <p className="text-xs mt-1">
            Add internship or exchange details in each student's curriculum
            view.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-2 text-gray-600 font-semibold">
                  Student
                </th>
                <th className="text-left px-4 py-2 text-gray-600 font-semibold">
                  Cohort
                </th>
                <th className="text-center px-4 py-2 text-gray-600 font-semibold">
                  Year
                </th>
                <th className="text-center px-4 py-2 text-gray-600 font-semibold">
                  Type
                </th>
                <th className="text-left px-4 py-2 text-gray-600 font-semibold">
                  Details
                </th>
                <th className="text-left px-4 py-2 text-gray-600 font-semibold">
                  Destination
                </th>
                <th className="text-left px-4 py-2 text-gray-600 font-semibold">
                  Host
                </th>
                <th className="text-center px-4 py-2 text-gray-600 font-semibold">
                  Agreement
                </th>
                <th className="text-center px-4 py-2 text-gray-600 font-semibold">
                  Grant
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((e, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-4 py-2">
                    <div className="font-medium text-gray-800">{e.name}</div>
                    <div className="text-gray-400">{e.email}</div>
                  </td>
                  <td className="px-4 py-2 text-gray-500">{e.cohort}</td>
                  <td className="px-4 py-2 text-center text-gray-500">
                    {e.year}
                  </td>
                  <td className="px-4 py-2 text-center">
                    <span
                      className={`px-2 py-0.5 rounded-full font-medium ${
                        e.type === 'Internship'
                          ? 'bg-indigo-100 text-indigo-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {e.type}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-gray-500">{e.intType}</td>
                  <td className="px-4 py-2 text-gray-500">{e.destination}</td>
                  <td
                    className="px-4 py-2 text-gray-500 max-w-32 truncate"
                    title={e.host}
                  >
                    {e.host}
                  </td>
                  <td
                    className={`px-4 py-2 text-center font-medium ${agreementColor(
                      e.agreement
                    )}`}
                  >
                    {e.agreement}
                  </td>
                  <td className="px-4 py-2 text-center text-gray-500">
                    {e.grant}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ResitView({ students }) {
  const [groupBy, setGroupBy] = useState('course');
  const [filterYear, setFilterYear] = useState('all');
  const enrolmentDates = [
    ...new Set(students.map((s) => s.EnrolmentDate)),
  ].sort();
  const filteredStudents =
    filterYear === 'all'
      ? students
      : students.filter((s) => s.EnrolmentDate === filterYear);
  const failedEntries = [];
  filteredStudents.forEach((s) => {
    (s.courses || [])
      .filter((c) => c.status === 'Failed')
      .forEach((c) => {
        failedEntries.push({
          studentName: s.Name,
          studentEmail: s.Email,
          enrolmentDate: s.EnrolmentDate,
          courseName: c.name,
          ects: c.ects,
          grade: c.grade || '—',
          type: c.type,
          year: c.year,
        });
      });
  });
  const byCourse = {};
  failedEntries.forEach((e) => {
    if (!byCourse[e.courseName])
      byCourse[e.courseName] = {
        courseName: e.courseName,
        ects: e.ects,
        type: e.type,
        students: [],
      };
    byCourse[e.courseName].students.push(e);
  });
  const byStudent = {};
  failedEntries.forEach((e) => {
    if (!byStudent[e.studentName])
      byStudent[e.studentName] = {
        studentName: e.studentName,
        email: e.studentEmail,
        enrolmentDate: e.enrolmentDate,
        courses: [],
      };
    byStudent[e.studentName].courses.push(e);
  });
  const courseList = Object.values(byCourse).sort(
    (a, b) => b.students.length - a.students.length
  );
  const studentList = Object.values(byStudent).sort((a, b) =>
    a.studentName.localeCompare(b.studentName)
  );
  const typeLabel = {
    compulsory: 'Compulsory',
    ape: 'Photonics Elective',
    mde: 'Engineering Elective',
    thesis: 'Thesis',
    internship: 'Internship',
  };

  const downloadCSV = () => {
    const rows = [
      [
        'Student',
        'Email',
        'Enrolment Date',
        'Course',
        'ECTS',
        'Grade',
        'Type',
        'MA Year',
      ],
    ];
    failedEntries.forEach((e) =>
      rows.push([
        e.studentName,
        e.studentEmail,
        e.enrolmentDate,
        e.courseName,
        e.ects,
        e.grade,
        e.type,
        'MA' + e.year,
      ])
    );
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PRISM_Resits_${
      filterYear === 'all' ? 'All' : filterYear
    }.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-gray-500">
            Filter by enrolment date:
          </span>
          <select
            className="border rounded-lg px-3 py-1.5 text-xs"
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
          >
            <option value="all">All students</option>
            {enrolmentDates.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <div className="flex rounded-lg border border-gray-200 overflow-hidden text-xs">
            <button
              onClick={() => setGroupBy('course')}
              className={`px-3 py-1.5 font-medium ${
                groupBy === 'course'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              By Course
            </button>
            <button
              onClick={() => setGroupBy('student')}
              className={`px-3 py-1.5 font-medium ${
                groupBy === 'student'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              By Student
            </button>
          </div>
          <button
            onClick={downloadCSV}
            disabled={failedEntries.length === 0}
            className="text-xs px-3 py-1.5 rounded-lg border border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-medium disabled:opacity-40"
          >
            ⬇️ Download CSV
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-white rounded-xl border border-gray-200 p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-red-500">
            {failedEntries.length}
          </div>
          <div className="text-xs text-gray-400 mt-0.5">
            Failed course entries
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-orange-500">
            {courseList.length}
          </div>
          <div className="text-xs text-gray-400 mt-0.5">
            Courses with resits
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-indigo-500">
            {studentList.length}
          </div>
          <div className="text-xs text-gray-400 mt-0.5">
            Students with resits
          </div>
        </div>
      </div>
      {failedEntries.length === 0 ? (
        <div className="bg-white rounded-xl border-2 border-dashed border-gray-200 p-10 text-center text-gray-400">
          <div className="text-3xl mb-2">✅</div>
          <p className="font-medium">
            No failed courses
            {filterYear !== 'all'
              ? ` for students enrolled on ${filterYear}`
              : ''}
          </p>
        </div>
      ) : groupBy === 'course' ? (
        <div className="space-y-3">
          {courseList.map((c) => (
            <div
              key={c.courseName}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <div className="px-4 py-3 bg-red-50 border-b border-red-100 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-red-800 text-sm">
                    {c.courseName}
                  </span>
                  <span className="text-xs text-gray-400 ml-2">
                    {typeLabel[c.type] || c.type} · {c.ects} ECTS
                  </span>
                </div>
                <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                  {c.students.length} resit{c.students.length > 1 ? 's' : ''}
                </span>
              </div>
              <table className="w-full text-xs">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-4 py-2 text-gray-500 font-medium">
                      Student
                    </th>
                    <th className="text-left px-4 py-2 text-gray-500 font-medium">
                      Email
                    </th>
                    <th className="text-center px-4 py-2 text-gray-500 font-medium">
                      Grade
                    </th>
                    <th className="text-center px-4 py-2 text-gray-500 font-medium">
                      Enrolled
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {c.students.map((st, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium text-gray-800">
                        {st.studentName}
                      </td>
                      <td className="px-4 py-2 text-gray-500">
                        {st.studentEmail}
                      </td>
                      <td className="px-4 py-2 text-center font-bold text-red-500">
                        {st.grade}
                      </td>
                      <td className="px-4 py-2 text-center text-gray-400">
                        {st.enrolmentDate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {studentList.map((st) => (
            <div
              key={st.studentName}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <div className="px-4 py-3 bg-orange-50 border-b border-orange-100 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-orange-800 text-sm">
                    {st.studentName}
                  </span>
                  <span className="text-xs text-gray-400 ml-2">
                    {st.email} · Enrolled: {st.enrolmentDate}
                  </span>
                </div>
                <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                  {st.courses.length} failed course
                  {st.courses.length > 1 ? 's' : ''}
                </span>
              </div>
              <table className="w-full text-xs">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-4 py-2 text-gray-500 font-medium">
                      Course
                    </th>
                    <th className="text-left px-4 py-2 text-gray-500 font-medium">
                      Type
                    </th>
                    <th className="text-center px-4 py-2 text-gray-500 font-medium">
                      ECTS
                    </th>
                    <th className="text-center px-4 py-2 text-gray-500 font-medium">
                      Grade
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {st.courses.map((c, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium text-gray-800">
                        {c.courseName}
                      </td>
                      <td className="px-4 py-2 text-gray-500">
                        {typeLabel[c.type] || c.type}
                      </td>
                      <td className="px-4 py-2 text-center text-indigo-600 font-semibold">
                        {c.ects}
                      </td>
                      <td className="px-4 py-2 text-center font-bold text-red-500">
                        {c.grade}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TranscriptView({ student: s, onBack }) {
  const [yearFilter, setYearFilter] = useState('all');
  const enrolmentYear = s.enrolmentYear || '2025-2026';
  const isExchange = s.StudentType === 'Exchange student';

  // Exchange students use exchangeCourses; regular students use courses
  const allCourses = isExchange
    ? (s.exchangeCourses || []).map((c) => ({
        ...c,
        year: 1,
        type: 'exchange',
      }))
    : s.courses;

  const maYears = [...new Set(allCourses.map((c) => c.year))].sort();
  const displayCourses = isExchange
    ? allCourses
    : allCourses
        .filter((c) => yearFilter === 'all' || String(c.year) === yearFilter)
        .sort((a, b) => {
          if (a.type === 'thesis') return 1;
          if (b.type === 'thesis') return -1;
          return 0;
        });

  const filterLabel = isExchange
    ? `Exchange · ${s.exchangeSemester || 'Semester TBD'} · ${enrolmentYear}`
    : yearFilter === 'all'
    ? 'Full Programme Overview'
    : maYearLabel(enrolmentYear, parseInt(yearFilter));

  const graded = displayCourses.filter(
    (c) => c.grade !== '' && !isNaN(parseFloat(c.grade))
  );
  const weightedAvg =
    graded.length > 0
      ? (
          graded.reduce(
            (sum, c) => sum + parseFloat(c.grade) * Number(c.ects),
            0
          ) / graded.reduce((sum, c) => sum + Number(c.ects), 0)
        ).toFixed(2)
      : null;
  const passedECTS = displayCourses
    .filter((c) => c.status === 'Passed')
    .reduce((sum, c) => sum + Number(c.ects), 0);
  const totalECTS = displayCourses.reduce((sum, c) => sum + Number(c.ects), 0);
  const maxECTS = isExchange ? 30 : null;
  const typeLabel = {
    compulsory: 'Compulsory',
    ape: 'Photonics Elective',
    mde: 'Engineering Elective',
    thesis: 'Thesis',
    internship: 'Internship',
    exchange: 'Exchange Course',
  };
  const hasThesis =
    !isExchange &&
    (s.thesisTitle ||
      s.thesisPromoter ||
      s.thesisSupervisor ||
      s.thesisAbstract);

  const handlePrint = () => {
    const rows = displayCourses
      .map(
        (c, i) =>
          `<tr style="background:${i % 2 === 0 ? '#fff' : '#f9fafb'}"><td>${
            i + 1
          }</td><td><strong>${c.name}</strong></td><td>${
            typeLabel[c.type] || c.type
          }</td><td style="text-align:center">${maYearLabel(
            enrolmentYear,
            c.year
          )}</td><td style="text-align:center;color:#4338ca;font-weight:600">${
            c.ects
          }</td><td style="text-align:center;font-weight:700">${
            c.grade || '—'
          }</td><td style="text-align:center">${c.status}</td></tr>`
      )
      .join('');
    const annexSection = hasThesis
      ? `<div style="page-break-before:always;padding-top:8px"><div style="border-bottom:2px solid #4338ca;padding-bottom:16px;margin-bottom:24px;display:flex;justify-content:space-between"><div><div style="font-size:10px;font-weight:700;color:#4338ca;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Vrije Universiteit Brussel (MSPE)</div><div style="font-size:11px;color:#6b7280">Faculty of Engineering Sciences · Photonics Campus Gooik</div></div><div style="text-align:right;font-size:11px;color:#9ca3af"><div>Annex — Master Thesis</div><div>${
          s.Name
        }</div></div></div><div style="font-size:10px;font-weight:700;color:#4338ca;text-transform:uppercase;letter-spacing:.05em;margin-bottom:16px">Master Thesis Project</div><div style="margin-bottom:12px"><div style="font-size:10px;color:#9ca3af;text-transform:uppercase;margin-bottom:4px">Title</div><div style="font-size:13px;font-weight:600">${
          s.thesisTitle || 'Not yet assigned'
        }</div></div><div style="display:flex;gap:32px;margin-bottom:12px"><div><div style="font-size:10px;color:#9ca3af;text-transform:uppercase;margin-bottom:4px">Promoter</div><div>${
          s.thesisPromoter || '—'
        }</div></div><div><div style="font-size:10px;color:#9ca3af;text-transform:uppercase;margin-bottom:4px">Supervisor</div><div>${
          s.thesisSupervisor || '—'
        }</div></div></div>${
          s.thesisAbstract
            ? `<div><div style="font-size:10px;color:#9ca3af;text-transform:uppercase;margin-bottom:6px">Abstract</div><div style="font-size:11px;line-height:1.6;border-left:2px solid #c7d2fe;padding-left:12px">${s.thesisAbstract}</div></div>`
            : ''
        }<div style="margin-top:48px;padding-top:16px;border-top:1px solid #e5e7eb;display:flex;justify-content:space-between;font-size:11px;color:#9ca3af"><div><div style="margin-bottom:28px">Promoter</div><div style="border-top:1px solid #9ca3af;width:160px;padding-top:4px">Signature &amp; date</div></div><div style="text-align:right"><div style="margin-bottom:28px">Student</div><div style="border-top:1px solid #9ca3af;width:160px;padding-top:4px">Signature &amp; date</div></div></div><div style="margin-top:16px;text-align:center;font-size:10px;color:#d1d5db">Generated by PRISM · Vrije Universiteit Brussel (MSPE) · ${new Date().toLocaleDateString(
          'en-GB'
        )}</div></div>`
      : '';
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Transcript — ${
      s.Name
    }</title><style>*{box-sizing:border-box}body{font-family:Arial,sans-serif;font-size:12px;color:#111;padding:32px 40px}table{width:100%;border-collapse:collapse;margin-bottom:24px;font-size:11px}th{text-align:left;padding:6px 4px;border-bottom:1px solid #374151;color:#4b5563;font-weight:600}td{padding:5px 4px;border-bottom:1px solid #f3f4f6}@page{margin:15mm 18mm;size:A4}</style></head><body><div style="border-bottom:2px solid #4338ca;padding-bottom:16px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:10px;font-weight:700;color:#4338ca;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Vrije Universiteit Brussel (MSPE)</div><div style="font-size:11px;color:#6b7280">Faculty of Engineering Sciences · Photonics Campus Gooik</div><div style="margin-top:14px"><div style="font-size:20px;font-weight:700">${
      s.Name
    }</div><div style="font-size:13px;color:#6b7280;margin-top:2px">${
      s.Programme
    }</div><div style="font-size:11px;color:#9ca3af;margin-top:6px">📧 ${
      s.Email
    }${s.Nationality ? ' · 🌍 ' + s.Nationality : ''}${
      s.Degree ? ' · 🎓 ' + s.Degree : ''
    } · 📅 Enrolled: ${
      s.EnrolmentDate
    }</div></div></div><div style="text-align:right;font-size:11px;color:#9ca3af"><div>Academic Year: ${enrolmentYear}</div><div style="margin-top:2px">${filterLabel}</div></div></div><table><thead><tr><th style="width:20px">#</th><th>Course</th><th>Type</th><th style="text-align:center">Year</th><th style="text-align:center">ECTS</th><th style="text-align:center">Grade /20</th><th style="text-align:center">Status</th></tr></thead><tbody>${rows}</tbody></table><div style="border-top:2px solid #e5e7eb;padding-top:16px;display:flex;justify-content:space-between;align-items:flex-end">          <div style="font-size:11px;color:#6b7280;line-height:1.8"><div>Total ECTS assigned: <strong>${totalECTS}${
      isExchange ? ' / 30' : ''
    }</strong></div><div>ECTS passed: <strong>${passedECTS}</strong></div><div>Courses graded: <strong>${
      graded.length
    }</strong></div></div><div style="text-align:right"><div style="font-size:11px;color:#9ca3af;margin-bottom:4px">Weighted Average (ECTS)</div><div style="font-size:32px;font-weight:700;color:${
      weightedAvg >= 10 ? '#16a34a' : weightedAvg ? '#ef4444' : '#d1d5db'
    }">${
      weightedAvg ?? '—'
    }</div><div style="font-size:11px;color:#9ca3af">/ 20</div></div></div><div style="margin-top:48px;padding-top:16px;border-top:1px solid #e5e7eb;display:flex;justify-content:space-between;font-size:11px;color:#9ca3af"><div><div style="margin-bottom:28px">Programme Coordinator</div><div style="border-top:1px solid #9ca3af;width:160px;padding-top:4px">Signature &amp; date</div></div><div style="text-align:right"><div style="margin-bottom:28px">Student</div><div style="border-top:1px solid #9ca3af;width:160px;padding-top:4px">Signature &amp; date</div></div></div><div style="margin-top:16px;text-align:center;font-size:10px;color:#d1d5db">Generated by PRISM · Vrije Universiteit Brussel (MSPE) · ${new Date().toLocaleDateString(
      'en-GB'
    )}</div>${annexSection}</body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PRISM_Transcript_${s.Name.replace(
      /\s+/g,
      '_'
    )}_${enrolmentYear}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="text-indigo-600 text-xs hover:underline"
        >
          ← Back
        </button>
        <div className="flex gap-2 items-center flex-wrap">
          <span className="text-xs text-gray-500">Show:</span>
          {!isExchange &&
            [
              ['all', 'Full programme'],
              ...maYears.map((y) => [String(y), maYearLabel(enrolmentYear, y)]),
            ].map(([v, l]) => (
              <button
                key={v}
                onClick={() => setYearFilter(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                  yearFilter === v
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
                }`}
              >
                {l}
              </button>
            ))}
          <button
            onClick={handlePrint}
            className="ml-2 px-4 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-700"
          >
            ⬇️ Download transcript
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 max-w-2xl mx-auto">
        <div className="border-b-2 border-indigo-700 pb-4 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-1">
                Vrije Universiteit Brussel (MSPE)
              </div>
              <div className="text-xs text-gray-500">
                Faculty of Engineering Sciences · Photonics Campus Gooik
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400">
                Academic Year: {enrolmentYear}
              </div>
              <div className="text-xs text-gray-400 mt-1">{filterLabel}</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="text-xl font-bold text-gray-900">{s.Name}</div>
            <div className="text-sm text-gray-500 mt-0.5">{s.Programme}</div>
            <div className="flex gap-3 mt-2 flex-wrap text-xs text-gray-400">
              <span>📧 {s.Email}</span>
              {s.Nationality && <span>🌍 {s.Nationality}</span>}
              {s.Degree && <span>🎓 {s.Degree}</span>}
              <span>📅 Enrolled: {s.EnrolmentDate}</span>
            </div>
          </div>
        </div>
        <table className="w-full text-xs mb-6">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="text-left py-2 text-gray-600 font-semibold w-6">
                #
              </th>
              <th className="text-left py-2 text-gray-600 font-semibold">
                Course
              </th>
              <th className="text-left py-2 text-gray-600 font-semibold">
                Type
              </th>
              <th className="text-center py-2 text-gray-600 font-semibold">
                Year
              </th>
              <th className="text-center py-2 text-gray-600 font-semibold">
                ECTS
              </th>
              <th className="text-center py-2 text-gray-600 font-semibold">
                Grade /20
              </th>
              <th className="text-center py-2 text-gray-600 font-semibold">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {displayCourses.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-6 text-center text-gray-300 italic"
                >
                  No courses for this selection.
                </td>
              </tr>
            ) : (
              displayCourses.map((c, i) => (
                <tr
                  key={c.name}
                  className={`border-b border-gray-100 ${
                    i % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                >
                  <td className="py-1.5 text-gray-400">{i + 1}</td>
                  <td className="py-1.5 text-gray-800 font-medium pr-2">
                    {c.name}
                  </td>
                  <td className="py-1.5 text-gray-400">
                    {typeLabel[c.type] || c.type}
                  </td>
                  <td className="py-1.5 text-center text-gray-500">
                    {maYearLabel(enrolmentYear, c.year)}
                  </td>
                  <td className="py-1.5 text-center font-semibold text-indigo-700">
                    {c.ects}
                  </td>
                  <td className="py-1.5 text-center font-bold text-gray-800">
                    {c.grade !== '' ? (
                      c.grade
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-1.5 text-center">
                    <span
                      className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                        COURSE_STATUS_COLORS[c.status] ||
                        'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div className="border-t-2 border-gray-200 pt-4 flex justify-between items-end">
          <div className="space-y-1 text-xs text-gray-500">
            <div>
              Total ECTS assigned:{' '}
              <span className="font-semibold text-gray-700">
                {totalECTS}
                {maxECTS ? ' / ' + maxECTS : ''}
              </span>
            </div>
            <div>
              ECTS passed:{' '}
              <span className="font-semibold text-gray-700">{passedECTS}</span>
            </div>
            <div>
              Courses graded:{' '}
              <span className="font-semibold text-gray-700">
                {graded.length}
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-400 mb-1">
              Weighted Average (ECTS)
            </div>
            <div
              className={`text-3xl font-bold ${
                weightedAvg >= 10
                  ? 'text-green-600'
                  : weightedAvg
                  ? 'text-red-500'
                  : 'text-gray-300'
              }`}
            >
              {weightedAvg ?? '—'}
            </div>
            <div className="text-xs text-gray-400">/ 20</div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-100 flex justify-between text-xs text-gray-400">
          <div>
            <div className="mb-6">Programme Coordinator</div>
            <div className="border-t border-gray-400 w-40 pt-1">
              Signature &amp; date
            </div>
          </div>
          <div className="text-right">
            <div className="mb-6">Student</div>
            <div className="border-t border-gray-400 w-40 pt-1">
              Signature &amp; date
            </div>
          </div>
        </div>
        <div className="mt-4 text-center text-xs text-gray-300">
          Generated by PRISM · Vrije Universiteit Brussel (MSPE) ·{' '}
          {new Date().toLocaleDateString('en-GB')}
        </div>
      </div>

      {hasThesis && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 max-w-2xl mx-auto mt-6">
          <div className="border-b-2 border-indigo-700 pb-4 mb-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-1">
                  Vrije Universiteit Brussel (MSPE)
                </div>
                <div className="text-xs text-gray-500">
                  Faculty of Engineering Sciences · Photonics Campus Gooik
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400">
                  Annex — Master Thesis
                </div>
                <div className="text-xs text-gray-500 mt-1">{s.Name}</div>
              </div>
            </div>
          </div>
          <div className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-4">
            Master Thesis Project
          </div>
          <div className="space-y-4">
            <div>
              <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                Title
              </div>
              <div className="text-sm font-semibold text-gray-800">
                {s.thesisTitle || (
                  <span className="text-gray-300 italic font-normal">
                    Not yet assigned
                  </span>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                  Promoter
                </div>
                <div className="text-sm text-gray-700">
                  {s.thesisPromoter || '—'}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                  Supervisor
                </div>
                <div className="text-sm text-gray-700">
                  {s.thesisSupervisor || '—'}
                </div>
              </div>
            </div>
            {s.thesisAbstract && (
              <div>
                <div className="text-xs text-gray-400 uppercase tracking-wide mb-2">
                  Abstract
                </div>
                <div className="text-xs text-gray-700 leading-relaxed border-l-2 border-indigo-200 pl-3">
                  {s.thesisAbstract}
                </div>
              </div>
            )}
          </div>
          <div className="mt-10 pt-6 border-t border-gray-100 flex justify-between text-xs text-gray-400">
            <div>
              <div className="mb-6">Promoter</div>
              <div className="border-t border-gray-400 w-40 pt-1">
                Signature &amp; date
              </div>
            </div>
            <div className="text-right">
              <div className="mb-6">Student</div>
              <div className="border-t border-gray-400 w-40 pt-1">
                Signature &amp; date
              </div>
            </div>
          </div>
          <div className="mt-4 text-center text-xs text-gray-300">
            Generated by PRISM · Vrije Universiteit Brussel (MSPE) ·{' '}
            {new Date().toLocaleDateString('en-GB')}
          </div>
        </div>
      )}
    </div>
  );
}

function AppForm({ app, setApp, onSave, onCancel, title }) {
  const nat = app.Nationality || app.nationality || '';
  const cgpa = app.CGPA || app.cgpa || '';
  const phortify = phortifyEligible(nat, cgpa);
  const set = (k, v) =>
    setApp((p) => ({
      ...p,
      [k]: v,
      [k.charAt(0).toUpperCase() + k.slice(1)]: v,
    }));
  return (
    <div className="bg-white rounded-xl border border-indigo-200 p-5 mb-5 shadow-sm">
      <h3 className="font-semibold text-gray-700 mb-3">{title}</h3>
      <div className="grid grid-cols-2 gap-3">
        <input
          className="border rounded-lg px-3 py-2 text-sm"
          placeholder="Full name *"
          value={app.Name || app.name || ''}
          onChange={(e) => set('name', e.target.value)}
        />
        <input
          className="border rounded-lg px-3 py-2 text-sm"
          placeholder="Email *"
          value={app.Email || app.email || ''}
          onChange={(e) => set('email', e.target.value)}
        />
        <input
          type="date"
          className="border rounded-lg px-3 py-2 text-sm"
          value={app.ApplicationDate || app.date || ''}
          onChange={(e) => set('date', e.target.value)}
          min="2000-01-01"
          max="2099-12-31"
        />
        <select
          className="border rounded-lg px-3 py-2 text-sm"
          value={app.Status || app.status || 'Received'}
          onChange={(e) => set('status', e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <input
          className="border rounded-lg px-3 py-2 text-sm"
          placeholder="Prior degree"
          value={app.Degree || app.degree || ''}
          onChange={(e) => set('degree', e.target.value)}
        />
        <select
          className="border rounded-lg px-3 py-2 text-sm"
          value={app.StudentType || app.studentType || ''}
          onChange={(e) => set('studentType', e.target.value)}
        >
          <option value="">Student type</option>
          <option>MSPE</option>
          <option>RADMEP+</option>
          <option>Guest student</option>
          <option>Internship student</option>
          <option>Exchange student</option>
        </select>
        <select
          className="border rounded-lg px-3 py-2 text-sm"
          value={nat}
          onChange={(e) => set('nationality', e.target.value)}
        >
          <option value="">Nationality</option>
          {ALL_COUNTRIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          className="border rounded-lg px-3 py-2 text-sm"
          placeholder="CGPA (0–4)"
          type="number"
          step="0.01"
          min="0"
          max="4"
          value={cgpa}
          onChange={(e) => set('cgpa', e.target.value)}
        />
        <select
          className="border rounded-lg px-3 py-2 text-sm"
          value={app.Gender || app.gender || ''}
          onChange={(e) => set('gender', e.target.value)}
        >
          <option value="">Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Non-binary</option>
          <option>Prefer not to say</option>
        </select>
        <select
          className="border rounded-lg px-3 py-2 text-sm"
          value={app.MasterMind || app.masterMind || 'No'}
          onChange={(e) => set('masterMind', e.target.value)}
        >
          <option value="No">Master Mind Scholarship: No</option>
          <option value="Yes">Master Mind Scholarship: Yes</option>
        </select>
        <div
          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm border ${
            phortify
              ? 'border-green-300 bg-green-50 text-green-700'
              : 'border-gray-200 bg-gray-50 text-gray-400'
          }`}
        >
          <span>{phortify ? '✅' : '❌'}</span>
          <span className="font-medium">Phortify</span>
          <span className="text-xs ml-auto">
            {!nat
              ? 'fill nationality'
              : !cgpa
              ? 'fill CGPA'
              : phortify
              ? 'Eligible'
              : 'Not eligible'}
          </span>
        </div>
        <input
          className="border rounded-lg px-3 py-2 text-sm col-span-2"
          placeholder="Notes"
          value={app.Notes || app.notes || ''}
          onChange={(e) => set('notes', e.target.value)}
        />
        <div className="col-span-2">
          <label className="text-xs text-gray-500 block mb-1">
            Scholarship awarded
          </label>
          <select
            className="border rounded-lg px-3 py-2 text-sm w-full"
            value={app.ScholarshipAwarded || app.scholarshipAwarded || 'None'}
            onChange={(e) => set('scholarshipAwarded', e.target.value)}
          >
            <option value="None">None</option>
            <option>Master Mind</option>
            <option>Phortify</option>
            <option>Master Mind + Phortify</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className="text-xs text-gray-500 block mb-1">
            MA1 starts in academic year
          </label>
          <select
            className="border rounded-lg px-3 py-2 text-sm w-full"
            value={app.EnrolmentYear || app.enrolmentYear || '2025-2026'}
            onChange={(e) => set('enrolmentYear', e.target.value)}
          >
            {ACADEMIC_YEARS.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <button
          onClick={onSave}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700"
        >
          Save
        </button>
        <button onClick={onCancel} className="text-gray-500 px-4 py-2 text-sm">
          Cancel
        </button>
      </div>
    </div>
  );
}
