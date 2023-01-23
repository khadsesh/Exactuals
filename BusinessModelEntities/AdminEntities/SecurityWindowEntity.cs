using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.AdminEntities
{
    public class SecurityWindowEntity : BaseEntity
    {
        public int WindowId { get; set; }
        public string WindowDescription { get; set; }
        public string WindowTag { get; set; }
        public string Status { get; set; }
        public string PageName { get; set; }
        public string ReportDescription { get; set; }
        public Nullable<int> DetailWindowId { get; set; }
        public Nullable<int> SearchWindowId { get; set; }

        public int ApplicationId { get; set; }
        public int RoleId { get; set; }
        public bool TabIndicator { get; set; }
        public bool ViewIndicator { get; set; }
        public bool InsertIndicator { get; set; }
        public bool UpdateIndicator { get; set; }
        public bool DeleteIndicator { get; set; }
        public bool CopyIndicator { get; set; }
        public bool AssignToCurrentRole { get; set; }
        public int ApplicationRoleId { get; set; }
        public string WindowTypeDesc { get; set; }
        public string WindowTypeCode { get; set; }       
        public string ImageFileName { get; set; }
        public string SearchWindowName { get; set; }
        public string DetailWindowName { get; set; }
        public char Action { get; set; }
        public List<WindowAssignUnAssignedStatus> AssignUnassignList { get; set; }
    }

    public class WindowAssignUnAssignedStatus
    {
        public int WindowId { get; set; }
        public bool Status {get; set; }
        public string windowDescription { get; set; }
    }

}
