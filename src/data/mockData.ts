import { Patient, Appointment, Message, MedicalDocument, RehabProgram, CommunityPost, RecoveryUpdate } from '@/types';

export const mockPatients: Patient[] = [
  {
    id: 'p1', name: 'James Wilson', patientId: 'PT-2024-001', surgery: 'Knee Replacement',
    surgeryDate: '2026-02-15', status: 'On Track', lastUpdate: '2 hours ago',
    treatingDoctor: 'Dr. Sarah Chen', dateOfBirth: '1975-06-12', email: 'james.w@email.com',
    contactNumber: '+1 555-0101', recoveryStage: 'Physical Therapy',
    progressNotes: ['Patient showing good range of motion improvement', 'Swelling has reduced significantly'],
    symptoms: ['Mild stiffness in the morning'],
  },
  {
    id: 'p2', name: 'Maria Garcia', patientId: 'PT-2024-002', surgery: 'Hip Replacement',
    surgeryDate: '2026-02-20', status: 'Recovering', lastUpdate: '5 hours ago',
    treatingDoctor: 'Dr. Sarah Chen', dateOfBirth: '1968-03-22', email: 'maria.g@email.com',
    contactNumber: '+1 555-0102', recoveryStage: 'Early Recovery',
    progressNotes: ['Incision healing well', 'Started assisted walking'],
    symptoms: ['Moderate pain at incision site', 'Mild swelling'],
  },
  {
    id: 'p3', name: 'Robert Brown', patientId: 'PT-2024-003', surgery: 'Spinal Fusion',
    surgeryDate: '2026-01-10', status: 'Needs Attention', lastUpdate: '1 day ago',
    treatingDoctor: 'Dr. Sarah Chen', dateOfBirth: '1982-11-05', email: 'robert.b@email.com',
    contactNumber: '+1 555-0103', recoveryStage: 'Rehabilitation',
    progressNotes: ['Patient reports increased discomfort', 'Mobility improvement slower than expected'],
    symptoms: ['Persistent lower back pain', 'Difficulty with certain movements'],
  },
  {
    id: 'p4', name: 'Emily Davis', patientId: 'PT-2024-004', surgery: 'ACL Reconstruction',
    surgeryDate: '2026-03-01', status: 'On Track', lastUpdate: '3 hours ago',
    treatingDoctor: 'Dr. Sarah Chen', dateOfBirth: '1995-08-30', email: 'emily.d@email.com',
    contactNumber: '+1 555-0104', recoveryStage: 'Early Recovery',
    progressNotes: ['Excellent compliance with exercise protocol', 'Wound healing properly'],
    symptoms: ['Expected post-surgical swelling'],
  },
  {
    id: 'p5', name: 'Thomas Anderson', patientId: 'PT-2024-005', surgery: 'Shoulder Arthroscopy',
    surgeryDate: '2026-01-25', status: 'Completed', lastUpdate: '1 week ago',
    treatingDoctor: 'Dr. Sarah Chen', dateOfBirth: '1988-04-18', email: 'thomas.a@email.com',
    contactNumber: '+1 555-0105', recoveryStage: 'Discharged',
    progressNotes: ['Full recovery achieved', 'Range of motion restored to 95%'],
    symptoms: [],
  },
];

export const mockAppointments: Appointment[] = [
  { id: 'a1', patientName: 'James Wilson', patientId: 'p1', doctorName: 'Dr. Sarah Chen', date: '2026-03-18', time: '09:00 AM', status: 'Scheduled', type: 'Follow-up' },
  { id: 'a2', patientName: 'Maria Garcia', patientId: 'p2', doctorName: 'Dr. Sarah Chen', date: '2026-03-18', time: '10:30 AM', status: 'Confirmed', type: 'Post-op Check' },
  { id: 'a3', patientName: 'Robert Brown', patientId: 'p3', doctorName: 'Dr. Sarah Chen', date: '2026-03-19', time: '02:00 PM', status: 'Scheduled', type: 'Follow-up' },
  { id: 'a4', patientName: 'Emily Davis', patientId: 'p4', doctorName: 'Dr. Sarah Chen', date: '2026-03-20', time: '11:00 AM', status: 'Confirmed', type: 'Wound Check' },
  { id: 'a5', patientName: 'James Wilson', patientId: 'p1', doctorName: 'Dr. Sarah Chen', date: '2026-03-10', time: '09:00 AM', status: 'Completed', type: 'Follow-up' },
];

export const mockMessages: Message[] = [
  { id: 'm1', senderId: 'd1', senderName: 'Dr. Sarah Chen', senderRole: 'doctor', receiverId: 'p1', receiverName: 'James Wilson', content: 'Your latest X-ray results look great. Keep up the exercises.', timestamp: '2026-03-16 09:30 AM', read: true },
  { id: 'm2', senderId: 'p1', senderName: 'James Wilson', senderRole: 'patient', receiverId: 'd1', receiverName: 'Dr. Sarah Chen', content: 'Thank you, Doctor. I have a question about my medication dosage.', timestamp: '2026-03-16 10:15 AM', read: true },
  { id: 'm3', senderId: 'd1', senderName: 'Dr. Sarah Chen', senderRole: 'doctor', receiverId: 'p1', receiverName: 'James Wilson', content: 'Continue with the current dosage for 2 more weeks. We will reassess at your next appointment.', timestamp: '2026-03-16 10:45 AM', read: false },
  { id: 'm4', senderId: 'p2', senderName: 'Maria Garcia', senderRole: 'patient', receiverId: 'd1', receiverName: 'Dr. Sarah Chen', content: 'I am experiencing some discomfort around the incision area. Is this normal?', timestamp: '2026-03-15 03:20 PM', read: true },
  { id: 'm5', senderId: 'r1', senderName: 'Eastside Rehab Center', senderRole: 'rehab', receiverId: 'd1', receiverName: 'Dr. Sarah Chen', content: 'Patient James Wilson has completed 8 out of 12 therapy sessions. Progress is excellent.', timestamp: '2026-03-15 11:00 AM', read: true },
];

export const mockDocuments: MedicalDocument[] = [
  { id: 'doc1', patientId: 'p1', name: 'Discharge Summary - Knee Replacement', type: 'Discharge Summary', date: '2026-02-17', doctorName: 'Dr. Sarah Chen' },
  { id: 'doc2', patientId: 'p1', name: 'Post-Op Prescription', type: 'Prescription', date: '2026-02-17', doctorName: 'Dr. Sarah Chen' },
  { id: 'doc3', patientId: 'p1', name: 'Blood Work Results - March', type: 'Lab Report', date: '2026-03-10', doctorName: 'Dr. Sarah Chen' },
  { id: 'doc4', patientId: 'p1', name: 'Rehabilitation Plan - Knee Recovery', type: 'Rehab Plan', date: '2026-02-20', doctorName: 'Dr. Sarah Chen' },
  { id: 'doc5', patientId: 'p2', name: 'Discharge Summary - Hip Replacement', type: 'Discharge Summary', date: '2026-02-22', doctorName: 'Dr. Sarah Chen' },
  { id: 'doc6', patientId: 'p2', name: 'Post-Op Prescription', type: 'Prescription', date: '2026-02-22', doctorName: 'Dr. Sarah Chen' },
];

export const mockRehabPrograms: RehabProgram[] = [
  {
    id: 'rp1', patientId: 'p1', patientName: 'James Wilson', surgeryType: 'Knee Replacement',
    centerName: 'Eastside Rehab Center', therapist: 'Dr. Mike Thompson', therapy: 'Physical Therapy',
    sessions: '3x/week for 6 weeks', exercisePlan: ['Quad strengthening', 'Range of motion exercises', 'Stationary cycling', 'Balance training'],
    progress: 67, status: 'Active',
  },
  {
    id: 'rp2', patientId: 'p2', patientName: 'Maria Garcia', surgeryType: 'Hip Replacement',
    centerName: 'Eastside Rehab Center', therapist: 'Dr. Lisa Park', therapy: 'Occupational Therapy',
    sessions: '2x/week for 8 weeks', exercisePlan: ['Hip flexion exercises', 'Walking program', 'Stair climbing', 'Daily activity training'],
    progress: 25, status: 'Active',
  },
  {
    id: 'rp3', patientId: 'p3', patientName: 'Robert Brown', surgeryType: 'Spinal Fusion',
    centerName: 'Eastside Rehab Center', therapist: 'Dr. Mike Thompson', therapy: 'Physical Therapy',
    sessions: '3x/week for 12 weeks', exercisePlan: ['Core stabilization', 'Gentle stretching', 'Aquatic therapy', 'Posture training'],
    progress: 45, status: 'Active',
  },
  {
    id: 'rp4', patientId: 'p5', patientName: 'Thomas Anderson', surgeryType: 'Shoulder Arthroscopy',
    centerName: 'Eastside Rehab Center', therapist: 'Dr. Lisa Park', therapy: 'Physical Therapy',
    sessions: '2x/week for 4 weeks', exercisePlan: ['Pendulum exercises', 'Wall climbing', 'Resistance band work', 'Shoulder rotation'],
    progress: 100, status: 'Completed',
  },
];

export const mockCommunityPosts: CommunityPost[] = [
  {
    id: 'cp1', authorName: 'James Wilson', authorId: 'p1', surgeryType: 'Knee Replacement',
    content: 'Week 4 post knee replacement and I can finally walk without a walker! The physical therapy exercises have been incredibly helpful. Stay consistent with your exercises, it really does make a difference.',
    timestamp: '2026-03-15 02:30 PM', likes: 12,
    comments: [
      { id: 'c1', authorName: 'Emily Davis', content: 'That is amazing progress! I just had my ACL surgery and this gives me hope.', timestamp: '2026-03-15 03:00 PM' },
      { id: 'c2', authorName: 'Thomas Anderson', content: 'Consistency is key! Great job, James.', timestamp: '2026-03-15 04:15 PM' },
    ],
  },
  {
    id: 'cp2', authorName: 'Maria Garcia', authorId: 'p2', surgeryType: 'Hip Replacement',
    content: 'Any tips for sleeping comfortably after hip replacement? I keep waking up at night. Using a pillow between my knees helps but looking for more advice.',
    timestamp: '2026-03-14 08:00 PM', likes: 8,
    comments: [
      { id: 'c3', authorName: 'James Wilson', content: 'I found that an elevated bed position helped me a lot. Also try ice before bed.', timestamp: '2026-03-14 09:00 PM' },
    ],
  },
  {
    id: 'cp3', authorName: 'Thomas Anderson', authorId: 'p5', surgeryType: 'Shoulder Arthroscopy',
    content: 'Officially discharged from rehab today! Full range of motion restored. For anyone going through shoulder surgery recovery - it gets better. Trust the process and your medical team.',
    timestamp: '2026-03-10 11:00 AM', likes: 24,
    comments: [
      { id: 'c4', authorName: 'Emily Davis', content: 'Congratulations! That must feel incredible.', timestamp: '2026-03-10 12:00 PM' },
      { id: 'c5', authorName: 'Maria Garcia', content: 'So happy for you! Gives us all motivation.', timestamp: '2026-03-10 01:30 PM' },
    ],
  },
];

export const mockRecoveryUpdates: RecoveryUpdate[] = [
  { id: 'ru1', patientId: 'p1', date: '2026-03-16', stage: 'Physical Therapy', notes: 'Good range of motion. Continue with current exercises.', symptoms: ['Mild stiffness'], doctorNotes: 'Progress on track. Increase walking duration.' },
  { id: 'ru2', patientId: 'p1', date: '2026-03-10', stage: 'Early Mobility', notes: 'Started walking with assistance. Pain manageable.', symptoms: ['Mild swelling', 'Expected pain levels'], doctorNotes: 'Healing well. Begin physical therapy sessions.' },
  { id: 'ru3', patientId: 'p1', date: '2026-02-17', stage: 'Post-Surgery', notes: 'Surgery completed successfully. Patient stable.', symptoms: ['Post-surgical pain', 'Swelling'], doctorNotes: 'Monitor vitals. Begin gentle movement in 48 hours.' },
];
