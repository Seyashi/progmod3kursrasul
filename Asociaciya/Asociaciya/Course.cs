using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Xml.Serialization;

namespace Asociaciya
{
    public class Course
    {
        private Student enrolledStudent;

        public void EnrollStudent(Student student)
        {
            enrolledStudent= student;
        }
        public Student GetStudent()
        {
            return enrolledStudent;
        }
    }
}
