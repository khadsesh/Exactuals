using BusinessModelEntities.BaseEntities;

namespace BusinessModelEntities.AdminEntities
{
    public class SecurityRoleEntity : BaseEntity
    {
        public int? RoleId { get; set; }
        public string RoleDescription { get; set; }       
        public string Status { get; set; }
        public int ApplicationId { get; set; }   
        public bool AssignTo { get; set; }  
        public int? RoleCopy { get; set; }
        public int? AssignRoleId { get; set; }
        public int? UnassignRoleId { get; set; }
        public bool MaskedInd { get; set; }
    }
}
