using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace lb3true
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }
           private int Calculate(int a, int b)
        {
                return a + b;
        }
            private double Calculate(double a, double b)
        {
                return a + b;
        }
            private void button1_Click(object sender, EventArgs e)
        {
            int num1 = int.Parse(textBox1.Text);
            int num2 = int.Parse(textBox2.Text);
            int result = Calculate (num1 , num2);
            labelResult.Text = "Результат сложения: " + result;
        }

        private void button2_Click(object sender, EventArgs e)
        {
            int num1 = int.Parse(textBox1.Text);
            int num2 = int.Parse(textBox2.Text);
            int result = num1 - num2;
            labelResult.Text = "Результат вычитания: " + result;
        }

        private void button3_Click(object sender, EventArgs e)
        {
            textBox1.Clear();
            textBox2.Clear();
            labelResult.Text = " ";
        }

        private void labelResult_Click(object sender, EventArgs e)
        {

        }
    }
}
