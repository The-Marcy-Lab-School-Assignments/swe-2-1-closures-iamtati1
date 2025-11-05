// Oops! This factory function exposes the students array.
// Can you make it private using closure?

const createCourse = (topic, instructor) => {
  // private students array, only accessible via methods
  const students = [];

  return {
    topic,
    instructor,
    addStudent(name) {
      students.push(name);
    },
    removeStudent(name) {
      const index = students.indexOf(name);
      if (index !== -1) {
        students.splice(index, 1);
      }
    },
    getStudents() {
      // return a copy so outside code can't modify the array
      return [...students];
    }
  };
};

module.exports = {
  createCourse,
};
