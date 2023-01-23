namespace DataAccessLayer.Common.DBEntities
{
    using System;
    
    public class npc_sp_com_getsec_userapplid_processmgr_Result
    {
        public int application_id { get; set; }
        public Nullable<int> presentation_order { get; set; }
        public Nullable<int> toamt { get; set; }
        public Nullable<int> popup_toamt { get; set; }
        public string application_desc { get; set; }
    }
}
