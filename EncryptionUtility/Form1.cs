using PasswordEncryption.Utility;
using System;
using System.Windows.Forms;

namespace PasswordEncryption
{
    public partial class Form1 : Form
    {       
        public Form1()
        {
            InitializeComponent();
        }
        string DefaultEncryptionIV = "0101212121313636";
        string DefaultEncryptionkey = "0101212121313131";
        private void btnEncrypt_Click(object sender, EventArgs e)
        {           

            txtEncryptedPwd.Text = EncryptDecrptString.EncryptStringAES(txtOriginalPwd.Text , DefaultEncryptionkey, DefaultEncryptionIV);
        }

        private void Form1_Load(object sender, EventArgs e)
        {
        }

        private void btnDecrypt_Click(object sender, EventArgs e)
        {        
            txtOriginalPwd1.Text = EncryptDecrptString.DecryptStringAES(txtEncryptedPwd1.Text , DefaultEncryptionkey, DefaultEncryptionIV);
        }

    }
}
