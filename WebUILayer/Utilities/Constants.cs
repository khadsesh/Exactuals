using Microsoft.AspNetCore.Http;
using Newtonsoft.Json;

namespace WebUILayer.Utils
{
    public static class Messages
    {
        public const string GenericSessionErrorMsg = "An unexpected error was encountered. Please close your session and try again.";
        public const string GeneriLargeDataErrorMsg = "Please narrow down your filter criteria as this search retrieves too many records to be displayed."; 
        public const string InvalidCredentialsErrorMsg = "Login failed: Invalid UserId / Password";
        public const string ExceptionMessageEnter = "Enter in Log message";
    }

    public static class JWTTokenConst
    {
        public const string SecretKey = "P@r@M0uNt@P@RISUpGr@D3";
    }  
}
