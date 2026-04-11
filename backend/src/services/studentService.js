import { messyDataset } from '../data/messyDataset.js';

const normalizeDate = (value) => {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString().split('T')[0];
};

const cleanupReport = {
  removedDuplicates: 0,
  removedFields: ['meta.unusedField', 'students.created_at', 'students.createdAt'],
  standardizedFields: ['timestamp', 'students.createdDate'],
  notes: [
    'Removed duplicate students by id + email to avoid repeat records.',
    'Converted mixed date formats to YYYY-MM-DD for consistent sorting and filtering.',
    'Dropped unused metadata fields and unified student creation date into createdDate.',
  ],
};

const dedupeStudents = (students) => {
  const seen = new Set();
  const cleaned = [];

  students.forEach((student) => {
    const key = `${student.id}|${student.email}`;
    if (seen.has(key)) {
      cleanupReport.removedDuplicates += 1;
      return;
    }

    seen.add(key);
    cleaned.push({
      id: student.id,
      name: student.name,
      email: student.email,
      status: student.status,
      createdDate: normalizeDate(student.created_at || student.createdAt),
    });
  });

  return cleaned;
};

const cleanedStudents = dedupeStudents(messyDataset.students).map((student, index) => ({
  ...student,
  progress: 40 + index * 20,
  latestReview:
    index % 2 === 0
      ? 'Great consistency this month. Focus on system design mock interviews and API tradeoffs.'
      : 'Communication is improving. Keep practicing problem decomposition and clean code habits.',
}));

const studentReviews = new Map();

export const getStudentsPayload = () => ({
  status: messyDataset.status,
  timestamp: normalizeDate(messyDataset.timestamp),
  meta: {
    page: messyDataset.meta.page,
    limit: messyDataset.meta.limit,
    total: cleanedStudents.length,
  },
  cleanupReport,
  students: cleanedStudents,
});

export const getStudents = () => cleanedStudents;

export const getStudentById = (studentId) => cleanedStudents.find((item) => item.id === studentId);

export const submitReview = ({ studentId, mentorName, reviewText }) => {
  const existingStudent = getStudentById(studentId);
  if (!existingStudent) {
    return null;
  }

  const review = {
    id: `rev_${Date.now()}`,
    studentId,
    mentorName,
    reviewText,
    createdAt: new Date().toISOString(),
  };

  const bucket = studentReviews.get(studentId) || [];
  bucket.unshift(review);
  studentReviews.set(studentId, bucket);

  return review;
};

export const getLatestReviewForStudent = (studentId) => {
  const reviews = studentReviews.get(studentId) || [];
  return reviews[0] || null;
};

export const getReviewsForStudent = (studentId) => studentReviews.get(studentId) || [];
