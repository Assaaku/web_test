export const safeAvg = (list, selector) => {
  if (!Array.isArray(list) || list.length === 0) return 0;
  const total = list.reduce((sum, item) => sum + (Number(selector(item)) || 0), 0);
  return total / list.length;
};

export const computeCourseReport = ({ gradebook = [], attendances = [], exams = [], submissions = [], lessons = [], users = [] }) => {
  const totalStudents = users.length || gradebook.length;
  const avgGradePoint = safeAvg(gradebook, (r) => r.grade_point || r.grade || 0);

  const sorted = [...gradebook].sort((a, b) => (b.grade_point || 0) - (a.grade_point || 0));
  const top5 = sorted.slice(0, 5);
  const bottom5 = sorted.slice(-5).reverse();

  const attendanceAvg = safeAvg(attendances, (x) => x.points || x.score || 0);
  const examAvg = safeAvg(exams, (x) => x.points || x.score || 0);
  const submissionAvg = safeAvg(submissions, (x) => x.points || x.score || x.grade || 0);

  const lessonScores = new Map();
  submissions.forEach((s) => {
    if (!s.lesson_id) return;
    const current = lessonScores.get(s.lesson_id) || { submissions: [] };
    current.submissions.push(s);
    lessonScores.set(s.lesson_id, current);
  });
  attendances.forEach((a) => {
    if (!a.lesson_id) return;
    const current = lessonScores.get(a.lesson_id) || { submissions: [] };
    current.attendance = [...(current.attendance || []), a];
    lessonScores.set(a.lesson_id, current);
  });

  const weakLessons = lessons
    .map((lesson) => {
      const bundle = lessonScores.get(lesson.id) || {};
      const submissionAvgScore = safeAvg(bundle.submissions || [], (s) => s.points || s.score || s.grade || 0);
      const attendanceAvgScore = safeAvg(bundle.attendance || [], (a) => a.points || a.score || 0);
      const combined = submissionAvgScore * 0.6 + attendanceAvgScore * 0.4;
      return {
        lesson,
        submissionAvg: submissionAvgScore,
        attendanceAvg: attendanceAvgScore,
        combined,
        submissions: (bundle.submissions || []).length,
      };
    })
    .sort((a, b) => a.combined - b.combined)
    .slice(0, 5);

  return {
    totalStudents,
    avgGradePoint,
    top5,
    bottom5,
    attendanceAvg,
    examAvg,
    submissionAvg,
    weakLessons,
  };
};
