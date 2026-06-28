package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entity.Student;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.StudentRepository;

@Service
public class StudentServiceImpl implements StudentService {

    @Autowired
    private StudentRepository repository;

    @Override
    public Student saveStudent(Student student) {
        return repository.save(student);
    }

    @Override
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    @Override
    public Student getStudentById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id " + id));
    }

    @Override
    public Student updateStudent(Long id, Student student) {

        Student oldStudent = getStudentById(id);

        oldStudent.setName(student.getName());
        oldStudent.setEmail(student.getEmail());
        oldStudent.setCourse(student.getCourse());
        oldStudent.setAge(student.getAge());

        return repository.save(oldStudent);
    }

    @Override
    public void deleteStudent(Long id) {

        Student student = getStudentById(id);

        repository.delete(student);
    }
}