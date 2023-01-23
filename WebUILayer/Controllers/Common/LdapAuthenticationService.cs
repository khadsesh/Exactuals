using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.CommonEntity;
using ExceptionHandler;
using Microsoft.Extensions.Options;
using Novell.Directory.Ldap;

namespace WebUILayer.Controllers.Common
{
    public class LdapAuthenticationService : BaseController, IAuthenticationService
    {
        private const string MemberOfAttribute = "memberOf";
        private const string DisplayNameAttribute = "displayName";
        private const string SAMAccountNameAttribute = "sAMAccountName";

        private readonly AppSettings _config;
        private readonly LdapConnection _connection;

        public LdapAuthenticationService(IOptions<AppSettings> config)
        {
            _config = config.Value;
            _connection = new LdapConnection
            {
                SecureSocketLayer = true
            };
        }

        public bool Login(string username, string password, string domainName, ExceptionMessage message)
        {
            try {
                switch (domainName)
                {
                    case "paramount":
                        {
                            message.LastMessage = "Authenticating in Paramount Domain";
                            LdapConnection ldapConn = new LdapConnection();
                            ldapConn.Connect(_config.ldap.LDAPUrl, LdapConnection.DEFAULT_PORT);
                            ldapConn.Bind($"{_config.ldap.DomainName}\\{username}", password);
                            ldapConn.Disconnect();
                            return true;
                        }
                    case "viacomcbs":
                        {
                            message.LastMessage = "Authenticating in CBS Domain";
                            LdapConnection ldapConn = new LdapConnection();
                            ldapConn.Connect(_config.ldapViacomCBS.LDAPUrl, LdapConnection.DEFAULT_PORT);
                            ldapConn.Bind($"{_config.ldapViacomCBS.DomainName}\\{username}", password);
                            ldapConn.Disconnect();
                            return true;
                        }
                    case "viacommtvn":
                        {
                            message.LastMessage = "Authenticating in Viacom MTVN Domain";
                            LdapConnection ldapConn = new LdapConnection();
                            ldapConn.Connect(_config.ldapViacomMTVN.LDAPUrl, LdapConnection.DEFAULT_PORT);
                            ldapConn.Bind($"{_config.ldapViacomMTVN.DomainName}\\{username}", password);
                            ldapConn.Disconnect();
                            return true;
                        }
                    case "corp":
                        {
                            message.LastMessage = "Authenticating in CORP Domain";
                            LdapConnection ldapConn = new LdapConnection();
                            ldapConn.Connect(_config.ldapCORP.LDAPUrl, LdapConnection.DEFAULT_PORT);
                            ldapConn.Bind($"{_config.ldapCORP.DomainName}\\{username}", password);
                            ldapConn.Disconnect();
                            return true;
                        }
                    default:
                        break;
                }
                message.Fail();
                message.LastUserMessage = "Something went wrong, Please contact Application Support Team.";
                return false;
            }
            catch (LdapException ex)
            {
                string s = ex.InnerException.Message;
                Log(ex);
                return false;
            }
        }

        public string GetDomainName()
        {
            return _config.ldap.DomainName;
        }
    }
}
