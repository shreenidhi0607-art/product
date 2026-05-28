package com.kgisl.product.repository;

import com.kgisl.product.model.Customer;
import com.kgisl.product.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepository extends JpaRepository<Student, Integer> {

    Customer save(Customer customer);
}
