using System;
using System.Net.Mail;
using MailMessage = System.Net.Mail.MailMessage;
using System.Configuration;
using System.Net;
using System.IO;

namespace Infrastructure
{
    public class SMTPService : IEmailService
    {
        static string strSmtpServerName;
        static string strMailFrom;
        static string strDisplayFromName;
        SMTPService()
        { }
        public SMTPService(string smtpAddress, string emailFrom, string displayname)
        {
            strSmtpServerName = smtpAddress;
            strMailFrom = emailFrom;
            strDisplayFromName = displayname;
        }

        public Boolean SendMail(EmailEntity EmailEntity)
        {
            MailMessage ObjMailMessage = new MailMessage();

            ObjMailMessage.From = new MailAddress(strMailFrom, strDisplayFromName);

            foreach (string ToAddress in EmailEntity.EmailToList)
                ObjMailMessage.To.Add(new MailAddress(ToAddress));


            if (EmailEntity.EmailCCList != null)
            {
                foreach (string CCAddress in EmailEntity.EmailCCList)
                    ObjMailMessage.CC.Add(new MailAddress(CCAddress));
            }

            ObjMailMessage.Subject = EmailEntity.EmailSub;
            ObjMailMessage.Body = EmailEntity.Emailbody + "<br/> This is an system generated email, Please do not reply to this email! <br/> <br/> Thanks and Regards <br/><br/> Paris Support Team";
            ObjMailMessage.IsBodyHtml = true;

            var client = new SmtpClient(strSmtpServerName);
            //{
            //    Credentials = new NetworkCredential(strMailFrom, "Viacom$1"),
            //    EnableSsl = true
            //};
            try
            {
                client.Send(ObjMailMessage);
                return true;
            }
            catch
            {
                throw;
            }
            finally
            {
                ObjMailMessage.Dispose();
            }
        }


        public Boolean SendSMS(string SMSBody, string mobileNo)
        {
            string strUrl = "http://sms1.businesslead.co.in:8081/sendSMS?username=range&message=" + SMSBody + "&sendername=VSCODE&smstype=TRANS&numbers=" + mobileNo + "&apikey=5df9371c-80c1-42e0-b3e0-d7b82acc41dc";
            WebRequest request = HttpWebRequest.Create(strUrl);
            HttpWebResponse response = (HttpWebResponse)request.GetResponse();
            Stream s = (Stream)response.GetResponseStream();
            StreamReader readStream = new StreamReader(s);
            try
            {
                string dataString = readStream.ReadToEnd();
                response=null;
                s = null;
                s.Close();
                readStream.Close();
                return true;
            }
            catch
            {
                throw;
            }
        }
    }
}
