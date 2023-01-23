using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.CommonEntity
{
   public class LoginEntity : BaseEntity
    {
        public string UserId { get; set; }
        public string UserName { get; set; }
        public string Password { get; set; }
        public string DisplayName { get; set; }
        public bool IsAdmin { get; set; }
        public string DomainName { get; set; }
        public int ApplicationId { get; set; }
        public int UserApplicationRoleId { get; set; }
    }
}
