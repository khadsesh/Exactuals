namespace DataAccessLayer.Common.DBEntities
{
    using System;
    
    public class npc_sp_com_getsec_userapplid_Result
    {
        public int application_id { get; set; }
        public Nullable<int> presentation_order { get; set; }
        public int application_role_id { get; set; }
        public Nullable<int> toamt { get; set; }
        public Nullable<int> popup_toamt { get; set; }
        public string role_desc { get; set; }
        public Nullable<int> dept_cd { get; set; }
        public int role_id { get; set; }
        public bool pii_mask_ind { get; set; }
    }
}
