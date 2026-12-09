package com.assignment.studentmanagement.service;

import com.assignment.studentmanagement.model.Student;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class StudentService {
    // In-memory storage as permitted by the assignment.
    private final Map<Long, Student> students = new LinkedHashMap<>();

    public StudentService() {
        students.put(101L, new Student(101L, "Rahim Ahmed", "rahim@gmail.com", "CSE", "5th"));
        students.put(102L, new Student(102L, "Nusrat Jahan", "nusrat@gmail.com", "EEE", "3rd"));
        students.put(103L, new Student(103L, "Tanvir Hasan", "tanvir@gmail.com", "ICT", "7th"));
    }

    public List<Student> findAll() {
        return new ArrayList<>(students.values());
    }

    public Optional<Student> findById(Long id) {
        return Optional.ofNullable(students.get(id));
    }

    public Student create(Student student) {
        if (students.containsKey(student.getId())) {
            throw new IllegalArgumentException("A student with ID " + student.getId() + " already exists");
        }
        students.put(student.getId(), student);
        return student;
    }

    public Optional<Student> update(Long id, Student updatedStudent) {
        if (!students.containsKey(id)) return Optional.empty();
        updatedStudent.setId(id);
        students.put(id, updatedStudent);
        return Optional.of(updatedStudent);
    }

    public boolean delete(Long id) {
        return students.remove(id) != null;
    }
}
