using ExceptionHandler;

namespace WebUILayer.Controllers.Common
{
    public interface IAuthenticationService
    {
        bool Login(string username, string password, string domainName, ExceptionMessage message);
        string GetDomainName();
    }
}
