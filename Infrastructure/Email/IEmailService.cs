using System;


namespace Infrastructure
{
    public interface IEmailService
    {
        Boolean SendMail(EmailEntity EmailEntity);
        Boolean SendSMS(string SMSBody, string mobileNo);
    }
}
