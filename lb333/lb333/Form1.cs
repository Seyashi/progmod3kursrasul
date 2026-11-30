using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace lb333
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }
        public class Calculator
        {
            public virtual double Calculate(double a, double b)
            {
                return a + b;
            }
        }
        public class SubtractCalculator : Calculator
        {
            public override double Calculate(double a, double b)
            {
                return a - b;
            }
        }

        private void button1_Click(object sender, EventArgs e)
        {
            Calculator calculator = new Calculator();
            CalculateAndShow(calculator, "результат cложения: ");
        }

        private void button2_Click(object sender, EventArgs e)
        {
            Calculator calculator = new SubtractCalculator();
            CalculateAndShow(calculator, "результат вычитания: ");
        }

        private void button3_Click(object sender, EventArgs e)
        {
            textBox1.Clear();
            textBox2.Clear();
            labelResult.Text = "";
            textBox1.Focus();
        }
        private void CalculateAndShow(Calculator calculator,string resultText)
        {
            double num1;
            double num2;

            if (!double.TryParse(textBox1.Text, out num1)||
               !double.TryParse(textBox2.Text, out num2))
        {
                labelResult.Text = "Введите два числа.";
                return;

            }
            double result = calculator.Calculate(num1, num2);
            labelResult.Text = resultText + result;


        }
    }
}
