using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.CommonEntity
{
    public class HomeAccessEntity : BaseEntity
    {
        public int ApplicationId { get; set; }
        public Nullable<int> PresentationOrder { get; set; }
        public Nullable<int> ToAmt { get; set; }
        public Nullable<int> PopupToAmount { get; set; }
        public string ApplicationDescription { get; set; }
        public List<HomeAccessChildEntity> ChildMenu { get; set; }
        public string UserId { get; set; }
        public string CSSClassName { get; set; }

    }
    public class HomeAccessChildEntity : BaseEntity
    {
        public int ChildId { get; set; }
        public string ImageFileName { get; set; }
        public string WindowTag { get; set; }
        public string WindowDescription { get; set; }
        public string PageName { get; set; }
        public string Routelink { get; set; }

        public string UserId { get; set; }
        public int ApplicationId { get; set; }
        public int SearchWindowId { get; set; }
        public string Icon { get; set; }
        public string ApplicationDescription { get; set; }
    }

    public class WindowAccessEntity : BaseEntity
    {
        public string PageName { get; set; }
        public bool AllowView { get; set; }
        public bool AllowInsert { get; set; }
        public bool AllowUpdate { get; set; }
        public bool AllowDelete { get; set; }
        public bool AllowCopy { get; set; }
        public int ApplicationRoleId { get; set; }
        public int WindowId { get; set; }
        public string EncruptedWindowId { get; set; }
        public int? ApplicationId { get; set; }
        public string UserId { get; set; }
        public string WindowTag { get; set; }
    }


    public class UserAppRoleEntity : BaseEntity
    {
        public string UserId { get; set; }
        public int ApplicationId { get; set; }
        public Nullable<int> PresentationOrder { get; set; }
        public int ApplicationRoleId { get; set; }
        public Nullable<int> ToAmt { get; set; }
        public Nullable<int> PopupToAmt { get; set; }
        public string RoleDescription { get; set; }
        public Nullable<int> DepartmentCode { get; set; }
        public int RoleId { get; set; }
        public bool MaskedId { get; set; }
    }
}