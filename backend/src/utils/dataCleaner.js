export const cleanStudents = (data) => {
  const uniqueMap = new Map();

  data.students.forEach((student) => {
    if (!uniqueMap.has(student.id)) {
      let date = student.created_at || student.createdAt;

      const formattedDate = new Date(date).toISOString().split("T")[0];

      uniqueMap.set(student.id, {
        id: student.id,
        name: student.name,
        email: student.email,
        createdAt: formattedDate,
        status: student.status,
      });
    }
  });

  return Array.from(uniqueMap.values());
};