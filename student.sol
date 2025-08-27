// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract StudentRecord {
    struct Student {
        string fname;
        string lname;
        string mono;
        string dob;
        uint marks;
    }

    Student[] public students;  // array of students

    // new student add karne ka function
    function addStudent(
        string memory _fname,
        string memory _lname,
        string memory _mono,
        string memory _dob,
        uint _marks
    ) public {
        students.push(Student(_fname, _lname, _mono, _dob, _marks));
    }

    // ek student ko fetch karne ka function (index se)
    function getStudent(uint _index) public view returns (
        string memory,
        string memory,
        string memory,
        string memory,
        uint
    ) {
        require(_index < students.length, "Invalid index");
        Student memory s = students[_index];
        return (s.fname, s.lname, s.mono, s.dob, s.marks);
    }

    // total students count
    function getTotalStudents() public view returns (uint) {
        return students.length;
    }

    // saare students return karne ka function
    function getAllStudents() public view returns (Student[] memory) {
        return students;
    }
}
